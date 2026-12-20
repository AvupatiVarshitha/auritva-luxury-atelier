import { createFileRoute } from "@tanstack/react-router";
import { WishlistPage } from "@/components/storefront/more-pages";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Your Wishlist — AURITVA" },
      { name: "description", content: "Return to the pieces you have saved in your personal AURITVA edit." },
      { property: "og:title", content: "Your Wishlist — AURITVA" },
      { property: "og:description", content: "Return to the pieces you have saved in your personal AURITVA edit." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WishlistPage,
});