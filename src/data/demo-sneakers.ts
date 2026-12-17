/**
 * DEVELOPMENT DEMO DATA ONLY
 *
 * This file contains temporary placeholder sneaker entries for frontend
 * layout, filtering, sorting, cart, and WhatsApp enquiry testing.
 * These entries do NOT represent actual DANKIES store inventory or live stock.
 * Replace this module with real store inventory / Supabase queries later.
 */

export type SneakerCategory = "basketball" | "lifestyle" | "running" | "classics";

export type SneakerBrand =
  | "New Balance"
  | "Nike"
  | "Converse"
  | "Adidas"
  | "Jordan"
  | "ASICS"
  | "Vans";

export type SneakerColour = "black" | "white" | "grey" | "red" | "yellow";

export interface SneakerProduct {
  id: string;
  slug: string;
  name: string;
  shortTitle: string;
  subtitle: string;
  brand: SneakerBrand;
  category: SneakerCategory;
  collectionSlugs: string[];
  priceInr: number;
  sizesUk: number[];
  colour: SneakerColour;
  inStock: boolean;
  isNewArrival: boolean;
  isTopSeller: boolean;
  colourway: string;
  sku: string;
  description: string;
  image?: string;
  galleryImages?: string[];
  imageObjectPosition?: string;
  isDemoData: true;
}

export interface CollectionItem {
  slug: string;
  title: string;
  description: string;
  image?: string;
  imageObjectPosition?: string;
  isDemoData: true;
}

export const DEMO_COLLECTIONS: CollectionItem[] = [
  {
    slug: "court-essentials",
    title: "Court Essentials",
    description:
      "Hardwood icons, high-top leather silhouettes, and skate-tested low-tops.",
    image: "/images/curated/aj1-high-chicago.webp",
    imageObjectPosition: "50% 45%",
    isDemoData: true,
  },
  {
    slug: "daily-rotation",
    title: "Daily Rotation",
    description:
      "Versatile everyday pairs across Converse, Nike, Adidas, and Jordan.",
    image: "/images/curated/aj1-low-mocha.webp",
    imageObjectPosition: "50% 54%",
    isDemoData: true,
  },
  {
    slug: "archival-runners",
    title: "Archival Runners",
    description:
      "Metallic Y2K technical runners and cushioned mesh silhouettes.",
    image: "/images/hero/nb-2000-profile.jpg",
    imageObjectPosition: "50% 50%",
    isDemoData: true,
  },
];

export const ALL_UK_SIZES = [6, 7, 8, 9, 10, 11, 12] as const;

export const ALL_BRANDS: SneakerBrand[] = [
  "New Balance",
  "Nike",
  "Converse",
  "Adidas",
  "Jordan",
  "ASICS",
  "Vans",
];

export const COLOUR_SWATCHES: {
  value: SneakerColour;
  label: string;
  hex: string;
}[] = [
  { value: "black", label: "Black", hex: "#0A0A0A" },
  { value: "white", label: "White", hex: "#FFFFFF" },
  { value: "grey", label: "Grey", hex: "#9CA3AF" },
  { value: "red", label: "Red", hex: "#E10502" },
  { value: "yellow", label: "Cream / Volt", hex: "#E5C158" },
];

export const DEMO_SNEAKERS: SneakerProduct[] = [
  {
    id: "demo-14",
    slug: "new-balance-abzorb-2000",
    name: "New Balance ABZORB 2000 Silver Metallic",
    shortTitle: "NB ABZORB 2000",
    subtitle: "Silver Metallic",
    brand: "New Balance",
    category: "running",
    collectionSlugs: ["archival-runners", "daily-rotation"],
    priceInr: 16999,
    sizesUk: [6, 7, 8, 9, 10, 11],
    colour: "grey",
    inStock: true,
    isNewArrival: true,
    isTopSeller: true,
    colourway: "Silver Metallic / Castlerock Grey",
    sku: "DEMO-NB-014",
    description:
      "Development demo entry. Sculpted Y2K technical runner in metallic synthetic overlays, open mesh panels, and segmented full-length cushioning.",
    image: "/images/hero/nb-2000-pair.jpg",
    galleryImages: [
      "/images/hero/nb-2000-pair.jpg",
      "/images/hero/nb-2000-profile.jpg",
      "/images/hero/nb-2000-front.jpg",
    ],
    imageObjectPosition: "50% 48%",
    isDemoData: true,
  },
  {
    id: "demo-13",
    slug: "converse-chuck-70-high-black",
    name: "Converse Chuck 70 High Black",
    shortTitle: "Converse Chuck 70",
    subtitle: "Core Black",
    brand: "Converse",
    category: "classics",
    collectionSlugs: ["daily-rotation", "court-essentials"],
    priceInr: 6499,
    sizesUk: [6, 7, 8, 9, 10, 11, 12],
    colour: "black",
    inStock: true,
    isNewArrival: true,
    isTopSeller: true,
    colourway: "Black / Egret / Vintage White",
    sku: "DEMO-CV-013",
    description:
      "Development demo entry. Heavyweight canvas high-top with glossy foxing tape, winged tongue stitching, and cushioned OrthoLite footbed.",
    image: "/images/curated/converse-chuck-high.webp",
    galleryImages: ["/images/curated/converse-chuck-high.webp"],
    imageObjectPosition: "50% 62%",
    isDemoData: true,
  },
  {
    id: "demo-15",
    slug: "nike-p-6000-metallic-silver",
    name: "Nike P-6000 Metallic Silver",
    shortTitle: "Nike P-6000",
    subtitle: "Metallic Silver",
    brand: "Nike",
    category: "running",
    collectionSlugs: ["archival-runners", "daily-rotation"],
    priceInr: 9999,
    sizesUk: [6, 7, 8, 9, 10, 11],
    colour: "grey",
    inStock: true,
    isNewArrival: true,
    isTopSeller: true,
    colourway: "Metallic Silver / Sail / Black",
    sku: "DEMO-NK-015",
    description:
      "Development demo entry. Breathable horizontal and vertical mesh cage construction inspired by early-2000s Pegasus runners.",
    image: "/images/curated/nike-p6000-silver.webp",
    galleryImages: ["/images/curated/nike-p6000-silver.webp"],
    imageObjectPosition: "50% 66%",
    isDemoData: true,
  },
  {
    id: "demo-16",
    slug: "air-jordan-1-low-reverse-mocha",
    name: "Air Jordan 1 Low Reverse Mocha",
    shortTitle: "AJ1 Low Mocha",
    subtitle: "Sail / Mocha",
    brand: "Jordan",
    category: "lifestyle",
    collectionSlugs: ["daily-rotation", "court-essentials"],
    priceInr: 14999,
    sizesUk: [7, 8, 9, 10, 11],
    colour: "white",
    inStock: true,
    isNewArrival: true,
    isTopSeller: true,
    colourway: "Sail / Ridgerock / Cream",
    sku: "DEMO-JD-016",
    description:
      "Development demo entry. Low-profile suede and tumbled leather construction with oversized reverse swoosh and aged cream midsole.",
    image: "/images/curated/aj1-low-mocha.webp",
    galleryImages: ["/images/curated/aj1-low-mocha.webp"],
    imageObjectPosition: "50% 54%",
    isDemoData: true,
  },
  {
    id: "demo-01",
    slug: "air-jordan-1-chicago",
    name: "Air Jordan 1 High Chicago",
    shortTitle: "Air Jordan 1",
    subtitle: "Chicago",
    brand: "Jordan",
    category: "basketball",
    collectionSlugs: ["court-essentials"],
    priceInr: 7499,
    sizesUk: [6, 7, 8, 9, 10, 11, 12],
    colour: "red",
    inStock: true,
    isNewArrival: true,
    isTopSeller: false,
    colourway: "Varsity Red / Black / White",
    sku: "DEMO-JD-001",
    description:
      "Development demo entry. Classic high-top basketball silhouette with structured leather overlays and heritage court proportions.",
    image: "/images/curated/aj1-high-chicago.webp",
    galleryImages: ["/images/curated/aj1-high-chicago.webp"],
    imageObjectPosition: "50% 45%",
    isDemoData: true,
  },
  {
    id: "demo-02",
    slug: "nike-dunk-low-navy",
    name: "Nike Dunk Low Midnight Navy",
    shortTitle: "Nike Dunk Low",
    subtitle: "Midnight Navy",
    brand: "Nike",
    category: "classics",
    collectionSlugs: ["daily-rotation", "court-essentials"],
    priceInr: 4999,
    sizesUk: [6, 7, 8, 9, 10, 11],
    colour: "black",
    inStock: true,
    isNewArrival: true,
    isTopSeller: false,
    colourway: "Midnight Navy / Sail",
    sku: "DEMO-NK-002",
    description:
      "Development demo entry. Everyday low-top court silhouette with crisp navy leather overlays and padded collar.",
    image: "/images/curated/nike-dunk-navy.webp",
    galleryImages: ["/images/curated/nike-dunk-navy.webp"],
    imageObjectPosition: "50% 56%",
    isDemoData: true,
  },
  {
    id: "demo-04",
    slug: "adidas-samba-og",
    name: "Adidas Samba OG Black",
    shortTitle: "Adidas Samba OG",
    subtitle: "Black / Gum",
    brand: "Adidas",
    category: "classics",
    collectionSlugs: ["daily-rotation"],
    priceInr: 4799,
    sizesUk: [6, 7, 8, 9, 10, 11],
    colour: "black",
    inStock: true,
    isNewArrival: false,
    isTopSeller: true,
    colourway: "Core Black / Footwear White / Gum",
    sku: "DEMO-AD-004",
    description:
      "Development demo entry. Low-profile indoor football classic with suede T-toe overlay and gum rubber outsole.",
    isDemoData: true,
  },
  {
    id: "demo-07",
    slug: "nike-sb-dunk-grey-gum",
    name: "Nike SB Dunk Low Navy Gum",
    shortTitle: "Nike SB Dunk",
    subtitle: "Navy / Sail",
    brand: "Nike",
    category: "lifestyle",
    collectionSlugs: ["daily-rotation"],
    priceInr: 5499,
    sizesUk: [7, 8, 9, 10, 11],
    colour: "grey",
    inStock: true,
    isNewArrival: false,
    isTopSeller: false,
    colourway: "Deep Navy / Sail / Gum",
    sku: "DEMO-NK-007",
    description:
      "Development demo entry. Skate-ready low-top with padded tongue, durable suede uppers, and grippy cupsole.",
    image: "/images/curated/nike-sb-ollie.webp",
    galleryImages: ["/images/curated/nike-sb-ollie.webp"],
    imageObjectPosition: "50% 48%",
    isDemoData: true,
  },
  {
    id: "demo-03",
    slug: "nike-air-force-1-white",
    name: "Nike Air Force 1 '07 White",
    shortTitle: "Air Force 1",
    subtitle: "Triple White",
    brand: "Nike",
    category: "classics",
    collectionSlugs: ["daily-rotation", "court-essentials"],
    priceInr: 4299,
    sizesUk: [6, 7, 8, 9, 10, 11, 12],
    colour: "white",
    inStock: true,
    isNewArrival: false,
    isTopSeller: false,
    colourway: "White / White",
    sku: "DEMO-NK-003",
    description:
      "Development demo entry. Clean triple-white leather court silhouette with perforated toe box and cupsole cushioning.",
    isDemoData: true,
  },
  {
    id: "demo-05",
    slug: "new-balance-550-grey",
    name: "New Balance 550 Sea Salt Grey",
    shortTitle: "NB 550",
    subtitle: "Sea Salt",
    brand: "New Balance",
    category: "lifestyle",
    collectionSlugs: ["court-essentials", "daily-rotation"],
    priceInr: 5499,
    sizesUk: [7, 8, 9, 10, 11],
    colour: "grey",
    inStock: true,
    isNewArrival: false,
    isTopSeller: false,
    colourway: "Sea Salt / Neutral Grey",
    sku: "DEMO-NB-005",
    description:
      "Development demo entry. Late-80s low-top basketball revival silhouette with perforated side panels and neutral leather accents.",
    isDemoData: true,
  },
  {
    id: "demo-06",
    slug: "asics-gel-nyc-cream",
    name: "ASICS Gel-NYC Cream",
    shortTitle: "ASICS Gel-NYC",
    subtitle: "Cream",
    brand: "ASICS",
    category: "running",
    collectionSlugs: ["archival-runners"],
    priceInr: 9499,
    sizesUk: [7, 8, 9, 10, 11],
    colour: "yellow",
    inStock: true,
    isNewArrival: false,
    isTopSeller: false,
    colourway: "Cream / Oyster Grey",
    sku: "DEMO-AS-006",
    description:
      "Development demo entry. Technical mesh and suede runner combining archival upper tooling with sculpted foam cushioning.",
    isDemoData: true,
  },
  {
    id: "demo-08",
    slug: "air-jordan-1-low-purple",
    name: "Air Jordan 1 Low Court Purple",
    shortTitle: "AJ1 Low Purple",
    subtitle: "Court Purple",
    brand: "Jordan",
    category: "basketball",
    collectionSlugs: ["court-essentials"],
    priceInr: 7999,
    sizesUk: [7, 8, 9, 10, 11, 12],
    colour: "black",
    inStock: true,
    isNewArrival: false,
    isTopSeller: false,
    colourway: "Court Purple / Black / White",
    sku: "DEMO-JD-008",
    description:
      "Development demo entry. Smooth leather low-top court silhouette with contrast purple heel panel and crisp black overlays.",
    image: "/images/curated/aj1-low-purple.webp",
    galleryImages: ["/images/curated/aj1-low-purple.webp"],
    imageObjectPosition: "45% 58%",
    isDemoData: true,
  },
  {
    id: "demo-11",
    slug: "vans-old-skool-black",
    name: "Vans Old Skool Black",
    shortTitle: "Vans Old Skool",
    subtitle: "Black / White",
    brand: "Vans",
    category: "classics",
    collectionSlugs: ["daily-rotation"],
    priceInr: 3999,
    sizesUk: [6, 7, 8, 9, 10, 11],
    colour: "black",
    inStock: true,
    isNewArrival: false,
    isTopSeller: false,
    colourway: "Black / True White",
    sku: "DEMO-VN-011",
    description:
      "Development demo entry. Classic sidestripe canvas-and-suede low-top with vulcanized waffle outsole.",
    isDemoData: true,
  },
  {
    id: "demo-12",
    slug: "adidas-spezial-red",
    name: "Adidas Handball Spezial Red",
    shortTitle: "Adidas Spezial",
    subtitle: "Crimson",
    brand: "Adidas",
    category: "lifestyle",
    collectionSlugs: ["daily-rotation"],
    priceInr: 5299,
    sizesUk: [7, 8, 9, 10, 11],
    colour: "red",
    inStock: false,
    isNewArrival: false,
    isTopSeller: false,
    colourway: "Crimson Red / White / Gum",
    sku: "DEMO-AD-012",
    description:
      "Development demo entry. Soft suede indoor-sport classic in deep crimson with contrast serrated stripes.",
    isDemoData: true,
  },
];

export function formatInrPrice(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function getSneakerBySlug(slug: string): SneakerProduct | undefined {
  return DEMO_SNEAKERS.find((item) => item.slug === slug);
}

export function getCollectionBySlug(slug: string): CollectionItem | undefined {
  return DEMO_COLLECTIONS.find((item) => item.slug === slug);
}
