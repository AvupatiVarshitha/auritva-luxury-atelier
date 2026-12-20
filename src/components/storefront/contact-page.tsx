import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitContactEnquiry } from "@/lib/contact.functions";

export function ContactPage() {
  const submitEnquiry = useServerFn(submitContactEnquiry);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ state: "success" | "error"; text: string } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    const form = event.currentTarget;
    const fields = new FormData(form);

    try {
      const result = await submitEnquiry({
        data: {
          name: String(fields.get("name") ?? ""),
          email: String(fields.get("email") ?? ""),
          subject: String(fields.get("subject") ?? ""),
          message: String(fields.get("message") ?? ""),
          website: String(fields.get("website") ?? ""),
        },
      });

      if (result.ok) {
        form.reset();
        setFeedback({ state: "success", text: "Thank you. Your message has been received." });
      } else {
        setFeedback({ state: "error", text: "We couldn't save your message just now. Please try again." });
      }
    } catch {
      setFeedback({ state: "error", text: "We couldn't save your message just now. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="contact-layout">
      <div className="contact-layout__intro">
        <p className="eyebrow">A CONVERSATION WITH AURITVA</p>
        <h1 className="serif-heading">We would love to hear from you.</h1>
        <p>For questions about the collection or the AURITVA experience, leave us a note. Your message is kept private and shared with the store team.</p>
        <p className="eyebrow">SOCIAL</p>
        <p>Instagram · profile link to be confirmed</p>
      </div>

      <form className="contact-layout__form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" autoComplete="name" minLength={2} maxLength={100} required />
        </div>
        <div className="field">
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required />
        </div>
        <div className="field field--wide">
          <label htmlFor="contact-subject">Subject</label>
          <input id="contact-subject" name="subject" minLength={2} maxLength={150} required />
        </div>
        <div className="field field--wide">
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" minLength={10} maxLength={5000} required />
        </div>
        <div className="contact-honeypot" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <button className="button button--dark" type="submit" disabled={submitting}>
          {submitting ? "SENDING…" : "SEND YOUR MESSAGE"}
        </button>
        {feedback && <p className="contact-message" data-state={feedback.state} role={feedback.state === "error" ? "alert" : "status"}>{feedback.text}</p>}
      </form>
    </section>
  );
}