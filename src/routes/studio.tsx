import { createFileRoute } from "@tanstack/react-router";
import { TryOnStudio } from "@/components/storefront/try-on-studio";

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: [
      { title: "Product Studio Prototype · AURITVA" },
      {
        name: "description",
        content: "Preview the AURITVA product-owner try-on workflow prototype.",
      },
    ],
  }),
  component: TryOnStudio,
});
