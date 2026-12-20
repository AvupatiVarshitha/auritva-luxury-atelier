import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/storefront/more-pages";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — AURITVA" },
      { name: "description", content: "Read the AURITVA preview terms and checkout information." },
      { property: "og:title", content: "Terms & Conditions — AURITVA" },
      { property: "og:description", content: "Read the AURITVA preview terms and checkout information." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TermsRoute,
});

function TermsRoute() {
  return <PolicyPage kind="terms" />;
}