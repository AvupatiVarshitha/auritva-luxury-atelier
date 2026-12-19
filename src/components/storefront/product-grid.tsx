import type { Product } from "@/lib/storefront";
import { ProductCard } from "./product-card";

export function ProductGrid({ products, className = "" }: { products: Product[]; className?: string }) {
  return (
    <div className={`product-grid ${className}`.trim()}>
      {products.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}
    </div>
  );
}