import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/storefront/contact-page";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact AURITVA" },
      { name: "description", content: "Share a note with the AURITVA team." },
      { property: "og:title", content: "Contact AURITVA" },
      { property: "og:description", content: "Share a note with the AURITVA team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});