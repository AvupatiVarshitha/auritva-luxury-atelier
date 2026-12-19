import { Link } from "@tanstack/react-router";
import { products, useStorefront as noStorefront } from "@/lib/storefront";
import { useStorefront } from "./store-context";
import { ProductGrid } from "./product-grid";
import womenImage from "@/assets/campaign-women.jpg";
import menImage from "@/assets/campaign-men.jpg";
import unisexImage from "@/assets/campaign-unisex.jpg";

export function AboutPage() {
  return <article className="editorial">
    <section className="editorial__lead"><div className="editorial__lead-copy"><p className="eyebrow">THE HOUSE OF AURITVA</p><h1 className="serif-heading">Wear your presence.</h1><p>AURITVA is a contemporary expression of quiet confidence—where considered design meets the individuality of the person who wears it.</p></div><img className="editorial__lead-image" src={unisexImage} alt="AURITVA shared collection editorial" /></section>
    <section className="editorial__quote"><p className="eyebrow">OUR PHILOSOPHY</p><h2 className="serif-heading">An expression<br />of self.</h2><p>Style is not a uniform. It is a way of being.</p></section>
    <section className="editorial__closing"><img src={womenImage} alt="AURITVA women’s collection editorial" loading="lazy" /><div><p className="eyebrow">DESIGNED WITH INTENTION</p><h2 className="serif-heading">Quietly considered.<br />Entirely your own.</h2><p>We bring together thoughtful silhouettes, enduring textures, and a modern point of view. Each piece is an invitation to move through the world with ease and confidence.</p><Link className="text-link" to="/collections/$slug" params={{ slug: "all" }}>EXPLORE THE COLLECTION <span aria-hidden="true">↗</span></Link></div></section>
    <div className="editorial__closing" style={{ marginTop: 70 }}><div><p className="eyebrow">A WARDROBE FOR EVERY VERSION OF YOU</p><h2 className="serif-heading">Made to belong to you.</h2><p>Our perspective is contemporary, our ambition enduring: clothes that feel personal from the first wear.</p></div><img src={menImage} alt="AURITVA men’s collection editorial" loading="lazy" /></div>
  </article>;
}

export function WishlistPage() {
  const { wishlist } = useStorefront();
  const saved = products.filter((product) => wishlist.includes(product.slug));
  return <section className="wishlist-page"><div className="wishlist-page__heading"><div><p className="eyebrow">YOUR PERSONAL EDIT</p><h1 className="serif-heading">Wishlist</h1></div><p>{saved.length} {saved.length === 1 ? "piece" : "pieces"} saved</p></div>{saved.length ? <ProductGrid products={saved} /> : <div className="wishlist-empty"><h2>Your edit is taking shape.</h2><p>Save the pieces that speak to you and find them here.</p><Link className="button button--outline" to="/collections/$slug" params={{ slug: "all" }}>DISCOVER THE COLLECTION</Link></div>}</section>;
}

export function PolicyPage({ kind }: { kind: "privacy" | "terms" }) {
  if (kind === "privacy") return <article className="policy-page"><p className="eyebrow">AURITVA · PREVIEW</p><h1 className="serif-heading">Privacy policy</h1><div className="policy-page__notice"><p>This preview is not a complete legal policy. Please confirm the final privacy terms before the store is published.</p></div><h2 className="serif-heading">Information you provide</h2><p>If you submit the contact form, your name, email address, subject, and message are stored in the private AURITVA contact-submissions table so the store can respond.</p><h2 className="serif-heading">Shopping preferences</h2><p>The preview keeps your shopping bag and wishlist in this browser’s local storage. Clearing browser data removes those saved items.</p><h2 className="serif-heading">Questions</h2><p>For a privacy enquiry, use the <Link className="text-link" to="/contact">contact page</Link>.</p></article>;
  return <article className="policy-page"><p className="eyebrow">AURITVA · PREVIEW</p><h1 className="serif-heading">Terms &amp; conditions</h1><div className="policy-page__notice"><p>These are preview details, not final terms of sale. Please confirm the legal terms before enabling checkout.</p></div><h2 className="serif-heading">Sample collection</h2><p>Products and INR prices shown in this preview are sample catalog content. Availability and final product details have not been confirmed.</p><h2 className="serif-heading">Orders and payment</h2><p>Checkout is not connected. This preview does not accept orders or process payments.</p><h2 className="serif-heading">Contact</h2><p>Questions about the preview can be sent from the <Link className="text-link" to="/contact">contact page</Link>.</p></article>;
}