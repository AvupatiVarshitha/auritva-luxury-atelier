import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Heart, X } from "lucide-react";
import { formatPrice, type Product } from "@/lib/storefront";
import { useStorefront } from "./store-context";
import { ProductImage } from "./product-image";

export function ProductCard({ product, index = 0, priority = false }: { product: Product; index?: number; priority?: boolean }) {
  const { wishlist, toggleWishlist } = useStorefront();
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const saved = wishlist.includes(product.slug);

  return (
    <article className="product-card" style={{ animationDelay: `${Math.min(index, 6) * 55}ms` }}>
      <div className="product-card__image-wrap">
        <Link
          to="/products/$slug"
          params={{ slug: product.slug }}
          className="product-card__image-link"
          aria-label={`View ${product.name}`}
        >
          <ProductImage
            pictureClassName="product-card__image-picture"
            className="product-card__image"
            src={product.image}
            alt={`${product.name} — ${product.gender} collection`}
            sizes="(max-width: 720px) 50vw, (max-width: 980px) 33vw, 25vw"
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
          />
        </Link>
        {product.isNew && <span className="product-card__label">NEW DROP</span>}
        <button
          type="button"
          className="product-card__wishlist icon-button"
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={saved}
          onClick={() => toggleWishlist(product.slug)}
        >
          <Heart size={17} strokeWidth={1.4} fill={saved ? "currentColor" : "none"} />
        </button>
        <button className="product-card__quickview" type="button" onClick={() => setQuickViewOpen(true)}>
          QUICK VIEW
        </button>
      </div>
      <div className="product-card__details">
        <div className="product-card__meta"><span>{product.gender}</span><span>{product.category}</span></div>
        <div className="product-card__name-row">
          <Link to="/products/$slug" params={{ slug: product.slug }} className="product-card__name">{product.name}</Link>
          <span className="product-card__price">{formatPrice(product.price)}</span>
        </div>
      </div>
      {quickViewOpen && <QuickView product={product} onClose={() => setQuickViewOpen(false)} />}
    </article>
  );
}

function QuickView({ product, onClose }: { product: Product; onClose: () => void }) {
  const [size, setSize] = useState(product.sizes[1] ?? product.sizes[0] ?? "M");
  const { addToCart } = useStorefront();

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section className="quick-view" role="dialog" aria-modal="true" aria-label={`Quick view: ${product.name}`} onClick={(event) => event.stopPropagation()}>
        <button className="quick-view__close icon-button" type="button" aria-label="Close quick view" onClick={onClose}><X size={20} /></button>
        <ProductImage
          pictureClassName="quick-view__image-frame"
          className="quick-view__image"
          src={product.image}
          alt={`${product.name} in the ${product.gender} collection`}
          sizes="(max-width: 720px) 100vw, 50vw"
          loading="eager"
        />
        <div className="quick-view__content">
          <p className="eyebrow">{product.gender} · {product.category}</p>
          <h2 className="serif-heading quick-view__title">{product.name}</h2>
          <p className="quick-view__price">{formatPrice(product.price)}</p>
          <p className="quick-view__description">{product.description}</p>
          <fieldset className="size-picker">
            <legend>SELECT SIZE <span>— {size}</span></legend>
            <div className="size-picker__options">
              {product.sizes.map((option) => (
                <button key={option} type="button" className={`size-option${size === option ? " is-selected" : ""}`} aria-pressed={size === option} onClick={() => setSize(option)}>{option}</button>
              ))}
            </div>
          </fieldset>
          <button type="button" className="button button--dark quick-view__add" onClick={() => { addToCart(product, size); onClose(); }}>
            ADD TO BAG — {formatPrice(product.price)}
          </button>
          <Link className="text-link quick-view__link" to="/products/$slug" params={{ slug: product.slug }} onClick={onClose}>VIEW FULL DETAILS <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </div>
  );
}