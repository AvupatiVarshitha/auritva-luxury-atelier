import { createFileRoute, notFound } from "@tanstack/react-router";
import { z } from "zod";
import { CollectionPage } from "@/components/storefront/collection-page";
import { findCollection } from "@/lib/storefront";

const collectionSearchSchema = z.object({
  category: z.string().default("all").catch("all"),
  price: z.string().default("all").catch("all"),
  sort: z.string().default("featured").catch("featured"),
});

export const Route = createFileRoute("/collections/$slug")({
  validateSearch: collectionSearchSchema,
  head: ({ params }) => {
    const collection = findCollection(params.slug);
    const title = collection ? `${collection.title} — AURITVA` : "Collection — AURITVA";
    const description = collection?.description ?? "Explore the considered AURITVA collection.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CollectionRoute,
});

function CollectionRoute() {
  const { slug } = Route.useParams();
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  if (!findCollection(slug)) throw notFound();

  return (
    <CollectionPage
      slug={slug}
      filters={filters}
      onFilterChange={(field, value) => {
        void navigate({ search: (previous) => ({ ...previous, [field]: value }) });
      }}
    />
  );
}