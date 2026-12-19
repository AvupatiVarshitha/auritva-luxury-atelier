import { Link } from "@tanstack/react-router";
import { filterAndSortProducts, findCollection, productsForCollection, type CollectionFilters } from "@/lib/storefront";
import { ProductGrid } from "./product-grid";

export function CollectionPage({ slug, filters, onFilterChange }: {
  slug: string;
  filters: CollectionFilters;
  onFilterChange: (field: keyof CollectionFilters, value: string) => void;
}) {
  const collection = findCollection(slug);
  const allProducts = productsForCollection(slug);
  const visibleProducts = filterAndSortProducts(allProducts, filters);
  const categories = [...new Set(allProducts.map((product) => product.category))].sort();
  if (!collection) return null;

  return (
    <>
      <header className="collection-hero">
        <div className="collection-hero__copy"><p className="eyebrow">{collection.eyebrow}</p><h1 className="serif-heading">{collection.title}</h1><p>{collection.description}</p></div>
        <img className="collection-hero__image" src={collection.image} alt={`${collection.title} campaign`} />
      </header>
      <section className="collection-filters" aria-label="Filter collection">
        <span className="collection-filters__count">{visibleProducts.length} {visibleProducts.length === 1 ? "piece" : "pieces"}</span>
        <div className="collection-filters__controls">
          <label>Category <select aria-label="Filter by category" value={filters.category} onChange={(event) => onFilterChange("category", event.currentTarget.value)}>
            <option value="all">All categories</option>{categories.map((category) => <option key={category} value={category}>{category}</option>)}
          </select></label>
          <label>Price <select aria-label="Filter by price" value={filters.price} onChange={(event) => onFilterChange("price", event.currentTarget.value)}>
            <option value="all">All prices</option><option value="under-20000">Under ₹20,000</option><option value="20000-35000">₹20,000–₹35,000</option><option value="above-35000">Above ₹35,000</option>
          </select></label>
          <label>Sort <select aria-label="Sort products" value={filters.sort} onChange={(event) => onFilterChange("sort", event.currentTarget.value)}>
            <option value="featured">Featured</option><option value="newest">Latest</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option>
          </select></label>
        </div>
      </section>
      <section className="collection-products" aria-label={`${collection.title} pieces`}>
        {visibleProducts.length ? <ProductGrid products={visibleProducts} /> : <div className="collection-empty"><p>No pieces match this selection.</p><button className="text-link" type="button" onClick={() => { onFilterChange("category", "all"); onFilterChange("price", "all"); }}>CLEAR FILTERS</button></div>}
        {visibleProducts.length === 0 && <p className="collection-empty"><Link className="text-link" to="/collections/$slug" params={{ slug }}>VIEW ALL PIECES</Link></p>}
      </section>
    </>
  );
}