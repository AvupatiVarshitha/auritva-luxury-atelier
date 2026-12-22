import { Link } from "@tanstack/react-router";
import { products } from "@/lib/storefront";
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

type PolicyKind = "privacy" | "terms" | "shipping" | "returns";

const policyDrafts = {
  privacy: {
    title: "Privacy policy",
    notice: "Draft for review. Confirm the legal business identity, privacy contact, retention periods, applicable rights and any checkout disclosures before publication.",
    sections: [
      { title: "Who is responsible", body: <p>Data controller: [confirm the legal business name, registered address and privacy contact email]. For questions about personal information, use the <Link className="text-link" to="/contact">contact page</Link> until a dedicated privacy contact is confirmed.</p> },
      { title: "Information you provide", body: <p>If you send a contact enquiry, we collect your name, email address, subject and message. These details are stored in the private AURITVA contact-submissions store in Lovable Cloud and included in an email notification to the store owner through Lovable’s email service, so the team can respond. Confirm the business recipient and how long enquiries are retained: [to confirm].</p> },
      { title: "Shopping preferences", body: <p>The shopping bag and wishlist are saved in this browser, not in a customer account. They contain selected product, size and quantity details; clearing browser storage removes them. Customer accounts and order checkout are not connected in this preview, so the site does not currently collect shipping addresses or payment details.</p> },
      { title: "Site analytics", body: <><p>Visitor analytics and click tracking are enabled for the published site; this project is not published, and editor-preview activity is not counted. Lovable records pages visited, referral source, country, browser, operating system, device type, time spent, page speed, errors, and button and link clicks. Detailed data is kept for 90 days and daily summaries for one year.</p><p>Lovable’s analytics uses no cookies, stores nothing on your device, does not keep IP addresses and does not identify visitors. We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn’t identify you.</p><p>Lovable collects this data for us. <a className="text-link" href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">Lovable’s privacy policy</a> explains how it handles it. Detailed data is kept for 90 days; daily summaries are kept for a year.</p></> },
      { title: "Cookies and external services", body: <><p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p><p>The site loads Cormorant Garamond and DM Sans through Google Fonts. Google receives the font request, including the visitor’s IP address, requested font URL and request headers such as browser and operating-system details and the referring page. Google says it does not use Google Fonts request data to create end-user profiles or for targeted advertising. See <a className="text-link" href="https://developers.google.com/fonts/faq/privacy" target="_blank" rel="noreferrer">Google Fonts privacy information</a>.</p><p>If checkout is added later, this notice must be updated to identify the payment service and describe the information it receives. No payment details are collected by this preview.</p></> },
      { title: "Your choices and requests", body: <p>Contact us to ask about access, correction or deletion of enquiry information. Confirm the rights, response process, retention schedule and the contact details that apply to your location before publication: [to confirm].</p> },
    ],
  },
  terms: {
    title: "Terms & conditions",
    notice: "Draft only — not terms of sale. Confirm the legal seller details, governing law, prices, order, delivery, cancellation and customer-support rules before publication or checkout activation.",
    sections: [
      { title: "Seller and contact", body: <p>Website operator and seller: [confirm legal business name, registered address, business identifiers if applicable, and customer-support email].</p> },
      { title: "Products and prices", body: <p>Product descriptions, availability and INR prices currently shown are sample preview content and have not been confirmed as a real catalogue or offer. Replace them with approved product details, tax treatment, final prices and stock information before accepting orders.</p> },
      { title: "Orders and payment", body: <p>Checkout is not connected. This preview does not accept orders or process payments. Before launch, confirm when an order is accepted, payment timing and methods, applicable taxes, cancellations, refunds and how order confirmation is sent.</p> },
      { title: "Use of the site", body: <p>[Confirm the permitted-use terms, intellectual-property ownership, liability wording, complaint process and governing law with the business and its legal adviser.]</p> },
      { title: "Changes and contact", body: <p>These draft terms must be reviewed and dated before publication. For questions about this preview, use the <Link className="text-link" to="/contact">contact page</Link>.</p> },
    ],
  },
  shipping: {
    title: "Shipping policy",
    notice: "Draft framework — no shipping promise has been selected. Fill in and verify every delivery detail below before enabling orders.",
    sections: [
      { title: "Where we deliver", body: <p>Delivery locations: [confirm states, territories, serviceable pin codes and whether international delivery is offered].</p> },
      { title: "Processing and delivery times", body: <p>Order processing time: [confirm]. Estimated delivery by destination: [confirm]. State when an order is considered dispatched, how tracking is shared, and how holidays, remote areas, address errors or carrier delays are handled.</p> },
      { title: "Shipping charges and taxes", body: <p>Shipping fees, free-shipping thresholds, cash-on-delivery availability, and whether displayed prices include applicable taxes: [confirm]. Show the final charge before payment.</p> },
      { title: "Delivery issues", body: <p>Failed delivery, damaged parcels, missing packages and address changes: [confirm the customer contact method, evidence needed and resolution steps].</p> },
      { title: "Contact", body: <p>For shipping questions, use the <Link className="text-link" to="/contact">contact page</Link>. Add the operating support hours and expected response time: [to confirm].</p> },
    ],
  },
  returns: {
    title: "Returns & refunds",
    notice: "Draft framework — return eligibility and refund terms are not confirmed. Add the approved business rules before accepting orders.",
    sections: [
      { title: "Eligibility and return window", body: <p>Eligible items, condition and packaging requirements, and the number of days from delivery to request a return: [confirm]. List exclusions only after the business approves them.</p> },
      { title: "How to request a return", body: <p>Return request channel, information required, approval steps, return address, shipping responsibility and any pickup or restocking fees: [confirm].</p> },
      { title: "Refunds and exchanges", body: <p>Inspection process, refund amount, method, processing estimate, exchange or store-credit options, and treatment of original shipping charges: [confirm]. State how cancellations before dispatch are handled.</p> },
      { title: "Damaged or incorrect items", body: <p>How quickly customers must report a damaged, missing or incorrect item, what evidence is required, and the replacement or refund process: [confirm].</p> },
      { title: "Contact", body: <p>For a return or refund enquiry, use the <Link className="text-link" to="/contact">contact page</Link>. Confirm the support email and response time before publication.</p> },
    ],
  },
} satisfies Record<PolicyKind, { title: string; notice: string; sections: { title: string; body: React.ReactNode }[] }>;

export function PolicyPage({ kind }: { kind: PolicyKind }) {
  const policy = policyDrafts[kind];
  return (
    <article className="policy-page">
      <p className="eyebrow">AURITVA · POLICY DRAFT</p>
      <h1 className="serif-heading">{policy.title}</h1>
      <div className="policy-page__notice"><p>{policy.notice}</p></div>
      {policy.sections.map((section) => (
        <section key={section.title}>
          <h2 className="serif-heading">{section.title}</h2>
          {section.body}
        </section>
      ))}
    </article>
  );
}