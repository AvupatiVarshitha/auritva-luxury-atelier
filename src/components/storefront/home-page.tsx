import { Link } from "@tanstack/react-router";
import emblem from "@/assets/auritva-emblem.jpg.asset.json";
import { edits, genderEdits, products } from "@/lib/storefront";
import { ProductGrid } from "./product-grid";

export function HomePage() {
  const latest = products.filter((product) => product.isNew).slice(0, 4);

  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <div className="hero__content">
          <img className="hero__mark" src={emblem.url} alt="AURITVA gold A. monogram" />
          <h1 className="hero__wordmark" id="home-title">AURITVA</h1>
          <p className="hero__tagline">WEAR YOUR PRESENCE.</p>
          <Link className="hero__cta" to="/collections/$slug" params={{ slug: "all" }}>DISCOVER THE EDIT <span aria-hidden="true">↓</span></Link>
        </div>
        <span className="hero__index">AN EXPRESSION OF SELF</span>
        <span className="hero__season">CONTEMPORARY LUXURY</span>
      </section>

      <section className="philosophy" aria-labelledby="philosophy-title">
        <div>
          <p className="eyebrow">THE AURITVA PHILOSOPHY</p>
          <h2 className="serif-heading philosophy__title" id="philosophy-title">An expression<br />of self.</h2>
          <p className="philosophy__copy">Style is more than what you wear. It is how you move through the world.</p>
        </div>
        <div className="philosophy__body">
          <p>AURITVA is an invitation to embrace quiet confidence, considered details, and the beauty of being entirely yourself.</p>
          <p>Thoughtful silhouettes and enduring textures meet a contemporary point of view—pieces to live in, and return to.</p>
          <Link className="text-link" to="/about">DISCOVER THE HOUSE <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="edit-section" aria-labelledby="edit-title">
        <div className="section-heading">
          <div><p className="eyebrow">A CURATED PERSPECTIVE</p><h2 className="serif-heading section-heading__title" id="edit-title">The AURITVA Edit</h2></div>
          <p className="section-heading__note">Thoughtful silhouettes. Enduring textures. A wardrobe for every version of you.</p>
        </div>
        <div className="edit-grid">
          {edits.map((edit, index) => (
            <Link key={edit.slug} className="edit-card" to="/collections/$slug" params={{ slug: edit.slug }}>
              <div className="edit-card__image-wrap"><img className="edit-card__image" src={edit.image} alt={`${edit.title} editorial`} loading="lazy" /><span className="edit-card__number">0{index + 1} / 03</span></div>
              <div className="edit-card__title-row"><div><h3 className="edit-card__title">{edit.title}</h3><p className="edit-card__note">{edit.note}</p></div><span className="edit-card__arrow" aria-hidden="true">↗</span></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="gender-section" aria-labelledby="gender-title">
        <div className="section-heading">
          <div><p className="eyebrow">A WARDROBE WITHOUT COMPROMISE</p><h2 className="serif-heading section-heading__title" id="gender-title">Find your perspective</h2></div>
          <p className="section-heading__note">A distinct expression for every way of being.</p>
        </div>
        <div className="gender-grid">
          {genderEdits.map((edit) => (
            <Link key={edit.slug} className="gender-card" to="/collections/$slug" params={{ slug: edit.slug }}>
              <img className="gender-card__image" src={edit.image} alt={`${edit.title} fashion campaign`} loading="lazy" />
              <div className="gender-card__content"><h3 className="gender-card__title">{edit.title}</h3><p>{edit.note}</p></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="latest-section" aria-labelledby="latest-title">
        <div className="section-heading">
          <div><p className="eyebrow">A NEW POINT OF VIEW</p><h2 className="serif-heading section-heading__title" id="latest-title">Latest drops</h2></div>
          <p className="section-heading__note">New expressions of the AURITVA point of view, introduced with intention.</p>
        </div>
        <ProductGrid products={latest} />
        <div className="section-center"><Link className="text-link" to="/collections/$slug" params={{ slug: "latest-drops" }}>VIEW ALL PIECES <span aria-hidden="true">↗</span></Link></div>
      </section>

      <section className="statement" aria-labelledby="statement-title">
        <p className="eyebrow">BEYOND THE ORDINARY</p>
        <h2 className="serif-heading statement__title" id="statement-title">The art of showing up as<br />yourself.</h2>
        <p className="statement__copy">For the moments that matter, and all the moments in between, this is AURITVA.</p>
      </section>
    </>
  );
}