import type { Product } from "@/lib/storefront";
import { ProductCard } from "./product-card";

export function ProductGrid({ products, className = "", priorityCount = 0 }: { products: Product[]; className?: string; priorityCount?: number }) {
  return (
    <div className={`product-grid ${className}`.trim()}>
      {products.map((product, index) => <ProductCard key={product.slug} product={product} index={index} priority={index < priorityCount} />)}
    </div>
  );
}