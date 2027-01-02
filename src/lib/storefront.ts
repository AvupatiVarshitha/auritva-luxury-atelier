import womenCampaign from "@/assets/campaign-women.jpg";
import menCampaign from "@/assets/campaign-men.jpg";
import unisexCampaign from "@/assets/campaign-unisex.jpg";
import silkImage from "@/assets/product-silk.jpg";
import knitImage from "@/assets/product-knit.jpg";
import coatImage from "@/assets/product-coat.jpg";

export type Gender = "Women" | "Men" | "Unisex";
export type EditGroup = "Modern Form" | "Soft Structure" | "New Classics";

export type Product = {
  slug: string;
  name: string;
  price: number;
  category: string;
  gender: Gender;
  group: EditGroup;
  description: string;
  fitNote: string;
  fabric: string;
  care: string;
  image: string;
  gallery: string[];
  isNew: boolean;
  sizes: string[];
};

export type ResponsiveProductImageSources = {
  avif: string;
  jpeg: string;
};

function createResponsiveImageSources(name: string, original: string): ResponsiveProductImageSources {
  const base = `/product-images/${name}`;
  return {
    avif: `${base}-360.avif 360w, ${base}-660.avif 660w, ${base}-1020.avif 1020w`,
    jpeg: `${base}-360.jpg 360w, ${base}-660.jpg 660w, ${base}-1020.jpg 1020w, ${original} 1104w`,
  };
}

const responsiveProductImages: Record<string, ResponsiveProductImageSources> = {
  [silkImage]: createResponsiveImageSources("product-silk", silkImage),
  [knitImage]: createResponsiveImageSources("product-knit", knitImage),
  [coatImage]: createResponsiveImageSources("product-coat", coatImage),
  [womenCampaign]: createResponsiveImageSources("campaign-women", womenCampaign),
  [menCampaign]: createResponsiveImageSources("campaign-men", menCampaign),
  [unisexCampaign]: createResponsiveImageSources("campaign-unisex", unisexCampaign),
};

export function getResponsiveProductImageSources(src: string): ResponsiveProductImageSources | undefined {
  return responsiveProductImages[src];
}

export const products: Product[] = [
  {
    slug: "silk-column-shirt",
    name: "Silk Column Shirt",
    price: 18900,
    category: "Shirts",
    gender: "Women",
    group: "Modern Form",
    description: "A softly sculpted shirt in luminous silk, finished with a sweeping collar and a considered, easy line.",
    fitNote: "Softly sculpted with an easy, considered line.",
    fabric: "100% responsibly sourced silk",
    care: "Professional dry clean. Store folded in a cool, dry place.",
    image: silkImage,
    gallery: [silkImage, womenCampaign, knitImage],
    isNew: true,
    sizes: ["XS", "S", "M", "L"],
  },
  {
    slug: "the-ivory-longline",
    name: "The Ivory Longline",
    price: 34900,
    category: "Outerwear",
    gender: "Women",
    group: "Modern Form",
    description: "A clean, elongated silhouette with soft shoulders and a sense of quiet occasion.",
    fitNote: "Elongated silhouette with soft shoulders.",
    fabric: "Wool blend with cupro lining",
    care: "Professional dry clean only.",
    image: womenCampaign,
    gallery: [womenCampaign, silkImage, knitImage],
    isNew: true,
    sizes: ["XS", "S", "M", "L"],
  },
  {
    slug: "soft-geometry-knit",
    name: "Soft Geometry Knit",
    price: 19900,
    category: "Knitwear",
    gender: "Women",
    group: "Soft Structure",
    description: "An intimate layer in fine-gauge cashmere, shaped to drape rather than define.",
    fitNote: "Designed to drape rather than define.",
    fabric: "70% merino wool, 30% cashmere",
    care: "Hand wash cold with wool detergent. Dry flat.",
    image: knitImage,
    gallery: [knitImage, silkImage, womenCampaign],
    isNew: true,
    sizes: ["XS", "S", "M", "L"],
  },
  {
    slug: "everyday-form-trouser",
    name: "Everyday Form Trouser",
    price: 16900,
    category: "Trousers",
    gender: "Women",
    group: "New Classics",
    description: "A precise high-rise trouser with a fluid leg, designed to move effortlessly through the day.",
    fitNote: "High-rise waist with a fluid leg.",
    fabric: "Italian wool and cotton blend",
    care: "Professional dry clean. Cool iron inside out.",
    image: silkImage,
    gallery: [silkImage, womenCampaign, knitImage],
    isNew: false,
    sizes: ["XS", "S", "M", "L"],
  },
  {
    slug: "the-meridian-coat",
    name: "The Meridian Coat",
    price: 38500,
    category: "Outerwear",
    gender: "Men",
    group: "Modern Form",
    description: "A modern double-breasted coat in deep ink, balanced with soft structure and natural movement.",
    fitNote: "Double-breasted shape with soft structure.",
    fabric: "Italian double-face wool",
    care: "Professional dry clean only.",
    image: menCampaign,
    gallery: [menCampaign, coatImage, knitImage],
    isNew: true,
    sizes: ["S", "M", "L", "XL"],
  },
  {
    slug: "quiet-hour-knit",
    name: "Quiet Hour Knit",
    price: 18500,
    category: "Knitwear",
    gender: "Men",
    group: "Soft Structure",
    description: "A considered crewneck in exceptionally soft merino, made for the in-between hours.",
    fitNote: "A considered crewneck silhouette.",
    fabric: "100% extra-fine merino wool",
    care: "Hand wash cold. Dry flat away from direct heat.",
    image: knitImage,
    gallery: [knitImage, menCampaign, coatImage],
    isNew: false,
    sizes: ["S", "M", "L", "XL"],
  },
  {
    slug: "the-common-ground-coat",
    name: "The Common Ground Coat",
    price: 32900,
    category: "Outerwear",
    gender: "Unisex",
    group: "New Classics",
    description: "An open, generous shape in brushed wool—designed to belong to whoever wears it.",
    fitNote: "Open, generous shape.",
    fabric: "Recycled wool blend",
    care: "Professional dry clean. Air between wears.",
    image: coatImage,
    gallery: [coatImage, unisexCampaign, knitImage],
    isNew: true,
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    slug: "shared-lines-overshirt",
    name: "Shared Lines Overshirt",
    price: 21500,
    category: "Shirts",
    gender: "Unisex",
    group: "Modern Form",
    description: "A generously cut layer in washed cotton twill, with a precise pocket and an easy hand.",
    fitNote: "Generously cut overshirt.",
    fabric: "Organic cotton twill",
    care: "Machine wash cold with like colors. Line dry.",
    image: unisexCampaign,
    gallery: [unisexCampaign, coatImage, knitImage],
    isNew: false,
    sizes: ["XS", "S", "M", "L", "XL"],
  },
];

export const edits: { title: EditGroup; note: string; image: string; slug: string }[] = [
  { title: "Modern Form", note: "Clean lines, considered shape.", image: womenCampaign, slug: "modern-form" },
  { title: "Soft Structure", note: "A softer kind of presence.", image: knitImage, slug: "soft-structure" },
  { title: "New Classics", note: "Pieces to return to.", image: coatImage, slug: "new-classics" },
];

export const genderEdits: { title: Gender; image: string; note: string; slug: string }[] = [
  { title: "Women", image: womenCampaign, note: "A study in ease.", slug: "women" },
  { title: "Men", image: menCampaign, note: "Quietly considered.", slug: "men" },
  { title: "Unisex", image: unisexCampaign, note: "Made to belong to you.", slug: "unisex" },
];

export type Collection = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  category?: string;
};

export const collections: Record<string, Collection> = {
  all: {
    slug: "all",
    title: "Shop all",
    eyebrow: "THE COMPLETE AURITVA WARDROBE",
    description: "A considered collection of enduring pieces, defined by ease, material, and modern form.",
    image: womenCampaign,
  },
  "latest-drops": {
    slug: "latest-drops",
    title: "Latest drops",
    eyebrow: "JUST ARRIVED",
    description: "New expressions of the AURITVA point of view, introduced with intention.",
    image: unisexCampaign,
  },
  shirts: {
    slug: "shirts",
    title: "Shirts",
    eyebrow: "THE SHIRT COLLECTION",
    description: "Explore the latest AURITVA shirts.",
    image: silkImage,
    category: "Shirts",
  },
  outerwear: {
    slug: "outerwear",
    title: "Outerwear",
    eyebrow: "THE OUTERWEAR COLLECTION",
    description: "Explore the latest AURITVA outerwear.",
    image: coatImage,
    category: "Outerwear",
  },
  knitwear: {
    slug: "knitwear",
    title: "Knitwear",
    eyebrow: "THE KNITWEAR COLLECTION",
    description: "Explore the latest AURITVA knitwear.",
    image: knitImage,
    category: "Knitwear",
  },
  trousers: {
    slug: "trousers",
    title: "Trousers",
    eyebrow: "THE TROUSER COLLECTION",
    description: "Explore the latest AURITVA trousers.",
    image: silkImage,
    category: "Trousers",
  },
  women: {
    slug: "women",
    title: "Women",
    eyebrow: "THE WOMEN’S COLLECTION",
    description: "Quietly expressive pieces shaped around movement, confidence, and considered detail.",
    image: womenCampaign,
  },
  men: {
    slug: "men",
    title: "Men",
    eyebrow: "THE MEN’S COLLECTION",
    description: "A study in proportion and texture, made for a presence that needs no introduction.",
    image: menCampaign,
  },
  unisex: {
    slug: "unisex",
    title: "Unisex",
    eyebrow: "MADE TO BELONG TO YOU",
    description: "Shared silhouettes with a generous point of view—designed for whoever wears them.",
    image: unisexCampaign,
  },
  "modern-form": {
    slug: "modern-form",
    title: "Modern Form",
    eyebrow: "THE AURITVA EDIT · 01",
    description: "Clean lines, considered shape, and a quiet sense of occasion.",
    image: womenCampaign,
  },
  "soft-structure": {
    slug: "soft-structure",
    title: "Soft Structure",
    eyebrow: "THE AURITVA EDIT · 02",
    description: "A softer kind of presence, built around touchable texture and natural ease.",
    image: knitImage,
  },
  "new-classics": {
    slug: "new-classics",
    title: "New Classics",
    eyebrow: "THE AURITVA EDIT · 03",
    description: "Familiar forms, quietly refined—pieces to return to.",
    image: coatImage,
  },
};

export const shopCategories = [
  { slug: "latest-drops", label: "Latest drops" },
  { slug: "shirts", label: "Shirts" },
  { slug: "outerwear", label: "Outerwear" },
  { slug: "knitwear", label: "Knitwear" },
  { slug: "trousers", label: "Trousers" },
  { slug: "all", label: "Shop all" },
] as const;

export const shopGenders = [
  { slug: "women", label: "Women" },
  { slug: "men", label: "Men" },
  { slug: "unisex", label: "Unisex" },
] as const;

export type CollectionFilters = {
  category: string;
  price: string;
  sort: string;
};

export function findCollection(slug: string): Collection | undefined {
  return collections[slug];
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function findProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function productsForCollection(slug: string): Product[] {
  if (slug === "all") return products;
  if (slug === "latest-drops") return products.filter((product) => product.isNew);
  if (slug === "women" || slug === "men" || slug === "unisex") {
    return products.filter((product) => product.gender.toLowerCase() === slug);
  }
  const category = collections[slug]?.category;
  if (category) return products.filter((product) => product.category === category);
  const group = edits.find((edit) => edit.slug === slug)?.title;
  return products.filter((product) => product.group === group);
}

export function filterAndSortProducts(items: Product[], filters: CollectionFilters): Product[] {
  const filtered = items.filter((product) => {
    if (filters.category !== "all" && product.category !== filters.category) return false;
    if (filters.price === "under-20000" && product.price >= 20000) return false;
    if (filters.price === "20000-35000" && (product.price < 20000 || product.price > 35000)) return false;
    if (filters.price === "above-35000" && product.price <= 35000) return false;
    return true;
  });

  if (filters.sort === "price-low") return filtered.sort((a, b) => a.price - b.price);
  if (filters.sort === "price-high") return filtered.sort((a, b) => b.price - a.price);
  if (filters.sort === "newest") return filtered.sort((a, b) => Number(b.isNew) - Number(a.isNew));
  return filtered;
}

export function searchProducts(term: string): Product[] {
  const query = term.trim().toLowerCase();
  if (!query) return [];
  return products.filter((product) =>
    [product.name, product.category, product.gender, product.group].some((value) =>
      value.toLowerCase().includes(query),
    ),
  );
}