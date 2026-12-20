import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/storefront/home-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AURITVA — Contemporary Luxury" },
      { name: "description", content: "A considered wardrobe for every version of you. Discover the AURITVA edit." },
      { property: "og:title", content: "AURITVA — Contemporary Luxury" },
      { property: "og:description", content: "A considered wardrobe for every version of you. Discover the AURITVA edit." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});
