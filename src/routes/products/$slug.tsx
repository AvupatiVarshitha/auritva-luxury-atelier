import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProductPage } from "@/components/storefront/product-page";
import { findProduct } from "@/lib/storefront";

export const Route = createFileRoute("/products/$slug")({
  head: ({ params }) => {
    const product = findProduct(params.slug);
    const title = product ? `${product.name} — AURITVA` : "AURITVA — Contemporary Luxury";
    const description = product?.description ?? "Discover considered pieces from the AURITVA collection.";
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
  component: ProductRoute,
});

function ProductRoute() {
  const { slug } = Route.useParams();
  if (!findProduct(slug)) throw notFound();
  return <ProductPage slug={slug} />;
}