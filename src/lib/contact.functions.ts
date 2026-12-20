import { notifyOwner } from "@lovable.dev/email-js";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactEnquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  subject: z.string().trim().min(2).max(150),
  message: z.string().trim().min(10).max(5000),
  website: z.string().max(200).default(""),
});

export const submitContactEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => contactEnquirySchema.parse(input))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabase } = await import("@/integrations/supabase/client");
    const { error } = await supabase.from("contact_submissions").insert({
      id,
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
    });

    if (error) return { ok: false as const, ownerNotified: false };
    if (data.website.trim()) return { ok: true as const, ownerNotified: false };

    const notification = await notifyOwner(
      {
        subject: "New AURITVA contact enquiry",
        text: `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`,
        replyTo: data.email,
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `auritva-contact-${id}`,
      },
    );

    return { ok: true as const, ownerNotified: notification.sent };
  });