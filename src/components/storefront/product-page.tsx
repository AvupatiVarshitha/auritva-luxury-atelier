import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { findProduct, formatPrice, products } from "@/lib/storefront";
import { useStorefront } from "./store-context";
import { ProductGrid } from "./product-grid";
import { ProductImage } from "./product-image";

export function ProductPage({ slug }: { slug: string }) {
  const product = findProduct(slug);
  const { addToCart, wishlist, toggleWishlist } = useStorefront();
  const [size, setSize] = useState(product?.sizes[1] ?? product?.sizes[0] ?? "M");
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  if (!product) return null;
  const saved = wishlist.includes(product.slug);
  const related = products.filter((item) => item.gender === product.gender && item.slug !== product.slug).slice(0, 4);

  return (
    <>
      <article className="product-detail">
        <div className="product-detail__visual">
          {product.gallery.map((image, index) => (
            <ProductImage
              key={`${image}-${index}`}
              pictureClassName="product-detail__visual-item"
              className="product-detail__visual-image"
              src={image}
              alt={`${product.name} editorial view ${index + 1}`}
              sizes={index === 0 ? "(max-width: 720px) 88vw, 50vw" : "(max-width: 720px) 43vw, 25vw"}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
            />
          ))}
        </div>
        <div className="product-detail__info">
          <p className="product-detail__breadcrumb"><Link to="/collections/$slug" params={{ slug: product.gender.toLowerCase() }}>{product.gender}</Link> · {product.category}</p>
          <p className="eyebrow">{product.isNew ? "JUST ARRIVED" : product.group.toUpperCase()}</p>
          <h1 className="serif-heading product-detail__title">{product.name}</h1>
          <p className="product-detail__price">{formatPrice(product.price)}</p>
          <p className="product-detail__description">{product.description}</p>
          <div className="product-fit-summary">
            <div><span className="eyebrow">FIT</span><p>{product.fitNote}</p></div>
            <div><span className="eyebrow">MODEL</span><p>Height and size worn are not provided for this sample listing.</p></div>
          </div>
          <div className="product-detail__size-row">
            <fieldset className="size-picker product-detail__size">
              <legend>SELECT SIZE <span>— {size}</span></legend>
              <div className="size-picker__options">{product.sizes.map((option) => <button key={option} type="button" className={`size-option${size === option ? " is-selected" : ""}`} aria-pressed={size === option} onClick={() => setSize(option)}>{option}</button>)}</div>
            </fieldset>
            <button
              className="product-detail__size-guide-button"
              type="button"
              aria-expanded={sizeGuideOpen}
              aria-controls="product-size-guide"
              onClick={() => setSizeGuideOpen((open) => !open)}
            >
              SIZE GUIDE <span aria-hidden="true">{sizeGuideOpen ? "−" : "+"}</span>
            </button>
          </div>
          <section id="product-size-guide" className="product-size-guide" aria-label="Size guide" hidden={!sizeGuideOpen}>
            <p className="eyebrow">AVAILABLE SIZES · {product.sizes.join(" / ")}</p>
            <p>Measure your chest, waist, and hip, then compare with a similar piece you own. A confirmed AURITVA measurement chart is not available for this sample listing.</p>
            <p>For a size recommendation, <Link to="/contact">contact the AURITVA team</Link>.</p>
          </section>
          <div className="quantity-stepper" aria-label={`Quantity of ${product.name}`}><button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>−</button><span>{quantity}</span><button type="button" aria-label="Increase quantity" onClick={() => setQuantity((value) => Math.min(10, value + 1))}>+</button></div>
          <button type="button" className="button button--dark product-detail__add" onClick={() => addToCart(product, size, quantity)}>ADD TO BAG — {formatPrice(product.price * quantity)}</button>
          <button type="button" className="button button--outline product-detail__wishlist" aria-pressed={saved} onClick={() => toggleWishlist(product.slug)}><Heart size={15} fill={saved ? "currentColor" : "none"} />{saved ? "SAVED TO WISHLIST" : "ADD TO WISHLIST"}</button>
          <div className="product-service-links">
            <p className="eyebrow">DELIVERY &amp; RETURNS</p>
            <p>Policy details are drafts and still need confirmation.</p>
            <div>
              <Link to="/shipping">SHIPPING INFORMATION <span aria-hidden="true">↗</span></Link>
              <Link to="/returns">RETURNS &amp; REFUNDS <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <div className="product-accordions"><details><summary>PRODUCT DETAILS <span aria-hidden="true">＋</span></summary><p>{product.description}</p></details><details><summary>FABRIC &amp; COMPOSITION <span aria-hidden="true">＋</span></summary><p>{product.fabric}</p></details><details><summary>CARE <span aria-hidden="true">＋</span></summary><p>{product.care}</p></details></div>
          <p className="product-detail__note">Sample product details for the AURITVA preview. Checkout is not connected.</p>
        </div>
      </article>
      {related.length > 0 && <section className="related-products"><div className="section-heading"><div><p className="eyebrow">CONTINUE THE EDIT</p><h2 className="serif-heading section-heading__title">Related pieces</h2></div></div><ProductGrid products={related} /></section>}
    </>
  );
}