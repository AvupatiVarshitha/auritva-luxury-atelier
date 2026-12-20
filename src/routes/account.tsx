import { createFileRoute } from "@tanstack/react-router";
import { AccountPage } from "@/components/storefront/account-page";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "Your Account — AURITVA" },
      { name: "description", content: "Your AURITVA profile, saved wishlist, and order history." },
      { property: "og:title", content: "Your Account — AURITVA" },
      { property: "og:description", content: "Your AURITVA profile, saved wishlist, and order history." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AccountPage,
});