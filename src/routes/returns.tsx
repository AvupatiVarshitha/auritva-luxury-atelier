import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/storefront/more-pages";

export const Route = createFileRoute("/returns")({
  head: () => ({
    meta: [
      { title: "Returns & Refunds — AURITVA" },
      { name: "description", content: "Review the AURITVA returns and refunds draft and details to confirm before launch." },
      { property: "og:title", content: "Returns & Refunds — AURITVA" },
      { property: "og:description", content: "Review the AURITVA returns and refunds draft and details to confirm before launch." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReturnsRoute,
});

function ReturnsRoute() {
  return <PolicyPage kind="returns" />;
}