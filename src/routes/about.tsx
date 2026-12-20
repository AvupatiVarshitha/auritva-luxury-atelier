import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/storefront/more-pages";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — AURITVA" },
      { name: "description", content: "Discover the AURITVA philosophy: considered design, enduring textures, and quiet confidence." },
      { property: "og:title", content: "Our Story — AURITVA" },
      { property: "og:description", content: "Discover the AURITVA philosophy: considered design, enduring textures, and quiet confidence." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});