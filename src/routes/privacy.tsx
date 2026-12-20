import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/storefront/more-pages";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — AURITVA" },
      { name: "description", content: "Read the AURITVA preview privacy information." },
      { property: "og:title", content: "Privacy Policy — AURITVA" },
      { property: "og:description", content: "Read the AURITVA preview privacy information." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyRoute,
});

function PrivacyRoute() {
  return <PolicyPage kind="privacy" />;
}