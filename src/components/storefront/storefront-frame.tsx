import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Heart, Instagram, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { findProduct, formatPrice, searchProducts, shopGenders } from "@/lib/storefront";
import { StorefrontProvider, useStorefront } from "./store-context";
import { ProductImage } from "./product-image";

export function StorefrontFrame({ children }: { children: ReactNode }) {
  return <StorefrontProvider><FrameContent>{children}</FrameContent></StorefrontProvider>;
}

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className={`brand-mark${compact ? " brand-mark--compact" : ""}`} aria-label="AURITVA home">
      <img src="/favicon.png" alt="AURITVA gold A. monogram on deep navy" />
    </Link>
  );
}

function FrameContent({ children }: { children: ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const { cartOpen, setCartOpen } = useStorefront();

  return (
    <>
      <SiteHeader onSearch={() => setSearchOpen(true)} />
      <main id="main-content">{children}</main>
      <SiteFooter />
      {searchOpen && <SearchPanel onClose={() => setSearchOpen(false)} />}
      {cartOpen && <CartDrawer onClose={() => setCartOpen(false)} />}
    </>
  );
}

function SiteHeader({ onSearch }: {
  onSearch: () => void;
}) {
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);
  const { cart, wishlist, setCartOpen } = useStorefront();
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const updateHeader = () => {
      const header = headerRef.current;
      const inner = innerRef.current;
      const brand = brandRef.current;
      if (!header || !inner || !brand) return;

      const isMobile = window.matchMedia("(max-width: 720px)").matches;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const progress = reducedMotion
        ? Number(window.scrollY > 24)
        : Math.min(1, Math.max(0, (window.scrollY - 24) / 120));
      const setPx = (property: string, start: number, end: number) => {
        header.style.setProperty(property, `${start + (end - start) * progress}px`);
      };

      setPx("--header-inner-height", isMobile ? 64 : 74, isMobile ? 48 : 52);
      setPx("--header-nav-height", isMobile ? 40 : 43, isMobile ? 34 : 36);
      setPx("--header-nav-link-height", isMobile ? 39 : 42, isMobile ? 33 : 35);
      setPx("--header-brand-gap", isMobile ? 5 : 9, isMobile ? 5 : 6);
      setPx("--header-brand-logo-size", isMobile ? 30 : 33, isMobile ? 23 : 25);
      setPx("--header-brand-font-size", isMobile ? 14 : 16, isMobile ? 12 : 13);
      header.style.setProperty(
        "--header-brand-letter-spacing",
        `${(isMobile ? 0.18 : 0.24) + ((isMobile ? 0.13 : 0.16) - (isMobile ? 0.18 : 0.24)) * progress}em`,
      );
      const centeredLeft = Math.max(0, (inner.clientWidth - brand.getBoundingClientRect().width) / 2);
      header.style.setProperty("--header-brand-left", `${centeredLeft * (1 - progress)}px`);
    };

    let frame = 0;
    const handleScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        frame = 0;
        updateHeader();
      });
    };

    updateHeader();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="site-header__inner" ref={innerRef}>
        <Link to="/" className="site-header__brand" aria-label="AURITVA home" ref={brandRef}>
          <img src="/favicon.png" alt="" />
          <span>AURITVA</span>
        </Link>
        <div className="site-header__actions">
          <button className="icon-button" type="button" aria-label="Search products" onClick={onSearch}><Search size={17} strokeWidth={1.4} /></button>
          <Link className="icon-button" to="/account" aria-label="Your account"><UserRound size={17} strokeWidth={1.4} /></Link>
          <Link className="icon-button site-header__wishlist" to="/wishlist" aria-label={`Wishlist${wishlist.length ? `, ${wishlist.length} saved` : ""}`}>
            <Heart size={17} strokeWidth={1.4} />{wishlist.length > 0 && <span className="count-dot">{wishlist.length}</span>}
          </Link>
          <button className="icon-button site-header__bag" type="button" aria-label={`Shopping bag${cartCount ? `, ${cartCount} items` : ""}`} onClick={() => setCartOpen(true)}>
            <ShoppingBag size={17} strokeWidth={1.4} />{cartCount > 0 && <span className="count-dot">{cartCount}</span>}
          </button>
        </div>
      </div>
      <nav className="site-nav" aria-label="Shop navigation">
        <Link to="/collections/$slug" params={{ slug: "all" }}>SHOP ALL</Link>
        <Link to="/collections/$slug" params={{ slug: "latest-drops" }}>LATEST DROPS</Link>
        <details className="site-nav__gender">
          <summary>GENDER <span aria-hidden="true">⌄</span></summary>
          <div className="site-nav__dropdown">
            {shopGenders.map((item) => (
              <Link key={item.slug} to="/collections/$slug" params={{ slug: item.slug }}>{item.label}</Link>
            ))}
          </div>
        </details>
        <Link to="/about">ABOUT US</Link>
      </nav>
    </header>
  );
}

function SearchPanel({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchProducts(query).slice(0, 5), [query]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div className="search-backdrop" onClick={onClose}>
      <section className="search-panel" role="dialog" aria-modal="true" aria-label="Search AURITVA" onClick={(event) => event.stopPropagation()}>
        <div className="search-panel__top"><p className="eyebrow">DISCOVER AURITVA</p><button className="icon-button" type="button" aria-label="Close search" onClick={onClose}><X size={19} /></button></div>
        <label className="search-panel__field"><Search size={20} strokeWidth={1.4} /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pieces, edits, collections" aria-label="Search pieces, edits, and collections" /></label>
        {query.trim() ? (
          results.length ? <div className="search-results" aria-live="polite">{results.map((product) => (
            <Link key={product.slug} className="search-result" to="/products/$slug" params={{ slug: product.slug }} onClick={onClose}>
              <ProductImage pictureClassName="search-result__picture" className="search-result__image" src={product.image} alt="" sizes="42px" />
              <span className="search-result__name">{product.name}<small>{product.gender} · {product.category}</small></span><span>{formatPrice(product.price)}</span>
            </Link>
          ))}</div> : <p className="search-panel__empty" aria-live="polite">No pieces found for “{query}”. Try a collection or category.</p>
        ) : <p className="search-panel__hint">Try “silk”, “women”, “knitwear” or “modern form”.</p>}
      </section>
    </div>
  );
}

function CartDrawer({ onClose }: { onClose: () => void }) {
  const { cart, removeFromCart, setCartQuantity } = useStorefront();
  const lines = cart.map((line) => ({ line, product: findProduct(line.productSlug) })).filter((entry) => entry.product);
  const subtotal = lines.reduce((total, { line, product }) => total + (product?.price ?? 0) * line.quantity, 0);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Your shopping bag" onClick={(event) => event.stopPropagation()}>
        <div className="cart-drawer__heading"><div><p className="eyebrow">A CONSIDERED CHOICE</p><h2 className="serif-heading">Your bag <span>({cart.reduce((sum, item) => sum + item.quantity, 0)})</span></h2></div><button className="icon-button" type="button" aria-label="Close shopping bag" onClick={onClose}><X size={20} /></button></div>
        {lines.length ? <>
          <div className="cart-lines">{lines.map(({ line, product }) => product && (
            <article key={`${line.productSlug}-${line.size}`} className="cart-line">
              <Link to="/products/$slug" params={{ slug: product.slug }} onClick={onClose}>
                <ProductImage pictureClassName="cart-line__picture" src={product.image} alt={product.name} sizes="94px" />
              </Link>
              <div className="cart-line__info"><Link className="cart-line__name" to="/products/$slug" params={{ slug: product.slug }} onClick={onClose}>{product.name}</Link><span>SIZE {line.size}</span><span>{formatPrice(product.price)}</span>
                <div className="quantity-stepper" aria-label={`Quantity of ${product.name}`}><button type="button" aria-label="Decrease quantity" onClick={() => setCartQuantity(line.productSlug, line.size, line.quantity - 1)}>−</button><span>{line.quantity}</span><button type="button" aria-label="Increase quantity" onClick={() => setCartQuantity(line.productSlug, line.size, line.quantity + 1)}>+</button></div>
              </div>
              <button className="cart-line__remove" type="button" onClick={() => removeFromCart(line.productSlug, line.size)}>REMOVE</button>
            </article>
          ))}</div>
          <div className="cart-drawer__bottom"><p className="cart-subtotal"><span>SUBTOTAL</span><strong>{formatPrice(subtotal)}</strong></p><p className="cart-disclaimer">Shipping and taxes calculated at checkout.</p><button className="button button--dark" disabled>CHECKOUT — NOT CONNECTED</button><p className="cart-setup-note">Checkout will be available once a payment provider is connected.</p></div>
        </> : <div className="cart-empty"><ShoppingBag size={30} strokeWidth={1.1} /><p>Your bag is taking a moment.</p><span>Pieces you choose will find their place here.</span><button className="button button--outline" onClick={onClose} type="button">CONTINUE DISCOVERING</button></div>}
      </aside>
    </div>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main"><div className="site-footer__brand"><BrandMark /><p>WEAR YOUR PRESENCE.</p></div>
        <div className="site-footer__links"><div><span className="eyebrow">THE COLLECTION</span><Link to="/collections/$slug" params={{ slug: "all" }}>Shop all</Link><Link to="/collections/$slug" params={{ slug: "latest-drops" }}>Latest drops</Link><Link to="/collections/$slug" params={{ slug: "women" }}>Women</Link><Link to="/collections/$slug" params={{ slug: "men" }}>Men</Link><Link to="/collections/$slug" params={{ slug: "unisex" }}>Unisex</Link></div>
          <div><span className="eyebrow">THE HOUSE</span><Link to="/about">About us</Link><Link to="/contact">Contact</Link><Link to="/account">Your account</Link></div>
          <div><span className="eyebrow">AURITVA ONLINE</span><span className="site-footer__social" aria-label="Instagram profile link will be added when confirmed"><Instagram size={15} strokeWidth={1.4} /><span>Instagram · coming soon</span></span><Link to="/privacy">Privacy policy</Link><Link to="/terms">Terms &amp; conditions</Link><Link to="/shipping">Shipping policy</Link><Link to="/returns">Returns &amp; refunds</Link></div>
          <div className="site-footer__studio"><span className="eyebrow">FOR THE TEAM</span><Link to="/studio">Product Studio <span aria-hidden="true">↗</span></Link></div>
        </div>
      </div>
      <div className="site-footer__bottom"><span>© {new Date().getFullYear()} AURITVA. ALL RIGHTS RESERVED.</span><span>CRAFTED WITH INTENTION.</span><a href="#main-content">BACK TO TOP ↑</a></div>
    </footer>
  );
}