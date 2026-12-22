import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/storefront/more-pages";

export const Route = createFileRoute("/shipping")({
  head: () => ({
    meta: [
      { title: "Shipping Policy — AURITVA" },
      { name: "description", content: "Review the AURITVA shipping policy draft and details to confirm before launch." },
      { property: "og:title", content: "Shipping Policy — AURITVA" },
      { property: "og:description", content: "Review the AURITVA shipping policy draft and details to confirm before launch." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShippingRoute,
});

function ShippingRoute() {
  return <PolicyPage kind="shipping" />;
}