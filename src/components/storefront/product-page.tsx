import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { findProduct, formatPrice, products } from "@/lib/storefront";
import { useStorefront } from "./store-context";
import { ProductGrid } from "./product-grid";

export function ProductPage({ slug }: { slug: string }) {
  const product = findProduct(slug);
  const { addToCart, wishlist, toggleWishlist } = useStorefront();
  const [size, setSize] = useState(product?.sizes[1] ?? product?.sizes[0] ?? "M");
  const [quantity, setQuantity] = useState(1);
  if (!product) return null;
  const saved = wishlist.includes(product.slug);
  const related = products.filter((item) => item.gender === product.gender && item.slug !== product.slug).slice(0, 4);

  return (
    <>
      <article className="product-detail">
        <div className="product-detail__visual">{product.gallery.map((image, index) => <img key={`${image}-${index}`} src={image} alt={`${product.name} editorial view ${index + 1}`} loading={index === 0 ? "eager" : "lazy"} />)}</div>
        <div className="product-detail__info">
          <p className="product-detail__breadcrumb"><Link to="/collections/$slug" params={{ slug: product.gender.toLowerCase() }}>{product.gender}</Link> · {product.category}</p>
          <p className="eyebrow">{product.isNew ? "JUST ARRIVED" : product.group.toUpperCase()}</p>
          <h1 className="serif-heading product-detail__title">{product.name}</h1>
          <p className="product-detail__price">{formatPrice(product.price)}</p>
          <p className="product-detail__description">{product.description}</p>
          <fieldset className="size-picker product-detail__size"><legend>SELECT SIZE <span>— {size}</span></legend><div className="size-picker__options">{product.sizes.map((option) => <button key={option} type="button" className={`size-option${size === option ? " is-selected" : ""}`} aria-pressed={size === option} onClick={() => setSize(option)}>{option}</button>)}</div></fieldset>
          <div className="quantity-stepper" aria-label={`Quantity of ${product.name}`}><button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>−</button><span>{quantity}</span><button type="button" aria-label="Increase quantity" onClick={() => setQuantity((value) => Math.min(10, value + 1))}>+</button></div>
          <button type="button" className="button button--dark product-detail__add" onClick={() => addToCart(product, size, quantity)}>ADD TO BAG — {formatPrice(product.price * quantity)}</button>
          <button type="button" className="button button--outline product-detail__wishlist" aria-pressed={saved} onClick={() => toggleWishlist(product.slug)}><Heart size={15} fill={saved ? "currentColor" : "none"} />{saved ? "SAVED TO WISHLIST" : "ADD TO WISHLIST"}</button>
          <div className="product-accordions"><details><summary>PRODUCT DETAILS <span aria-hidden="true">＋</span></summary><p>{product.description}</p></details><details><summary>FABRIC &amp; COMPOSITION <span aria-hidden="true">＋</span></summary><p>{product.fabric}</p></details><details><summary>CARE <span aria-hidden="true">＋</span></summary><p>{product.care}</p></details></div>
          <p className="product-detail__note">Sample product details for the AURITVA preview. Checkout is not connected.</p>
        </div>
      </article>
      {related.length > 0 && <section className="related-products"><div className="section-heading"><div><p className="eyebrow">CONTINUE THE EDIT</p><h2 className="serif-heading section-heading__title">Related pieces</h2></div></div><ProductGrid products={related} /></section>}
    </>
  );
}