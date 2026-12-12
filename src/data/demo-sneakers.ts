/**
 * DEVELOPMENT DEMO DATA ONLY
 *
 * This file contains temporary placeholder sneaker entries for frontend
 * layout, filtering, sorting, cart, and WhatsApp enquiry testing.
 * These entries do NOT represent actual CHIC KICKS store inventory or live stock.
 * Replace this module with real store inventory / Supabase queries later.
 */

export type SneakerCategory = "basketball" | "lifestyle" | "running" | "classics";

export type SneakerBrand =
  | "Nike"
  | "Jordan"
  | "Adidas"
  | "New Balance"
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
  isDemoData: true;
}

export interface CollectionItem {
  slug: string;
  title: string;
  description: string;
  isDemoData: true;
}

export const DEMO_COLLECTIONS: CollectionItem[] = [
  {
    slug: "court-essentials",
    title: "Court Essentials",
    description:
      "Demo collection showcasing basketball silhouettes and court-inspired pairs.",
    isDemoData: true,
  },
  {
    slug: "daily-rotation",
    title: "Daily Rotation",
    description:
      "Demo collection featuring versatile everyday lifestyle sneakers.",
    isDemoData: true,
  },
  {
    slug: "archival-runners",
    title: "Archival Runners",
    description:
      "Demo collection highlighting technical runners and heritage classics.",
    isDemoData: true,
  },
];

export const ALL_UK_SIZES = [6, 7, 8, 9, 10, 11, 12] as const;

export const ALL_BRANDS: SneakerBrand[] = [
  "Nike",
  "Jordan",
  "Adidas",
  "New Balance",
  "ASICS",
  "Vans",
];

export const COLOUR_SWATCHES: {
  key: SneakerColour;
  label: string;
  hex: string;
  bordered?: boolean;
}[] = [
  { key: "black", label: "Black", hex: "#0A0A0A" },
  { key: "white", label: "White", hex: "#FFFFFF", bordered: true },
  { key: "grey", label: "Grey", hex: "#9CA3AF" },
  { key: "red", label: "Red", hex: "#E10502" },
  { key: "yellow", label: "Yellow", hex: "#FACC15" },
];

export const DEMO_SNEAKERS: SneakerProduct[] = [
  {
    id: "demo-01",
    slug: "air-jordan-1-chicago",
    name: "Air Jordan 1 Chicago",
    shortTitle: "Air Jordan 1",
    subtitle: "Chicago",
    brand: "Jordan",
    category: "basketball",
    collectionSlugs: ["court-essentials", "daily-rotation"],
    priceInr: 7499,
    sizesUk: [6, 7, 8, 9, 10, 11, 12],
    colour: "red",
    inStock: true,
    isNewArrival: true,
    isTopSeller: true,
    colourway: "Varsity Red / Black / White",
    sku: "DEMO-JD-001",
    description:
      "The Air Jordan 1 Chicago is a timeless classic, known for its iconic colourway and legacy on and off the court.",
    isDemoData: true,
  },
  {
    id: "demo-02",
    slug: "nike-dunk-low-panda",
    name: "Nike Dunk Low Panda",
    shortTitle: "Nike Dunk Low",
    subtitle: "Panda",
    brand: "Nike",
    category: "classics",
    collectionSlugs: ["daily-rotation"],
    priceInr: 4999,
    sizesUk: [6, 7, 8, 9, 10, 11],
    colour: "black",
    inStock: true,
    isNewArrival: true,
    isTopSeller: true,
    colourway: "Black / White",
    sku: "DEMO-NK-002",
    description:
      "Development demo entry. Low-top heritage hoops silhouette in monochrome black and white contrast panels.",
    isDemoData: true,
  },
  {
    id: "demo-03",
    slug: "nike-air-force-1-white",
    name: "Nike Air Force 1 White",
    shortTitle: "Nike Air Force 1",
    subtitle: "White",
    brand: "Nike",
    category: "classics",
    collectionSlugs: ["daily-rotation"],
    priceInr: 4299,
    sizesUk: [6, 7, 8, 9, 10, 11, 12],
    colour: "white",
    inStock: true,
    isNewArrival: false,
    isTopSeller: true,
    colourway: "Triple White",
    sku: "DEMO-NK-003",
    description:
      "Development demo entry. Clean triple-white court classic with crisp stitched overlays and cupsole profile.",
    isDemoData: true,
  },
  {
    id: "demo-04",
    slug: "adidas-samba-og",
    name: "Adidas Samba OG",
    shortTitle: "Adidas Samba",
    subtitle: "OG",
    brand: "Adidas",
    category: "classics",
    collectionSlugs: ["daily-rotation"],
    priceInr: 4799,
    sizesUk: [6, 7, 8, 9, 10, 11],
    colour: "black",
    inStock: true,
    isNewArrival: true,
    isTopSeller: true,
    colourway: "Core Black / Cloud White / Gum",
    sku: "DEMO-AD-004",
    description:
      "Development demo entry. Low-profile terrace icon featuring T-toe suede detailing and gum rubber outsole.",
    isDemoData: true,
  },
  {
    id: "demo-05",
    slug: "new-balance-550-grey",
    name: "New Balance 550 Grey",
    shortTitle: "New Balance 550",
    subtitle: "Grey",
    brand: "New Balance",
    category: "lifestyle",
    collectionSlugs: ["daily-rotation", "court-essentials"],
    priceInr: 5499,
    sizesUk: [7, 8, 9, 10, 11],
    colour: "grey",
    inStock: true,
    isNewArrival: true,
    isTopSeller: false,
    colourway: "White / Rain Cloud Grey",
    sku: "DEMO-NB-005",
    description:
      "Development demo entry. Late-80s basketball oxford silhouette reimagined in subtle white and grey panelling.",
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
    isNewArrival: true,
    isTopSeller: false,
    colourway: "Cream / Putty / Oatmeal",
    sku: "DEMO-AS-006",
    description:
      "Development demo entry. Heritage mesh-and-suede runner pairing archival upper lines with modern Gel cushioning.",
    isDemoData: true,
  },
  {
    id: "demo-07",
    slug: "nike-sb-dunk-grey-gum",
    name: "Nike SB Dunk Grey Gum",
    shortTitle: "Nike SB Dunk",
    subtitle: "Grey Gum",
    brand: "Nike",
    category: "lifestyle",
    collectionSlugs: ["daily-rotation"],
    priceInr: 5499,
    sizesUk: [7, 8, 9, 10, 11],
    colour: "grey",
    inStock: true,
    isNewArrival: false,
    isTopSeller: false,
    colourway: "Wolf Grey / White / Gum",
    sku: "DEMO-NK-007",
    description:
      "Development demo entry. Padded skate-ready dunk profile with neutral grey suede and classic gum outsole.",
    isDemoData: true,
  },
  {
    id: "demo-08",
    slug: "air-jordan-4-bred",
    name: "Air Jordan 4 Bred",
    shortTitle: "Air Jordan 4",
    subtitle: "Bred",
    brand: "Jordan",
    category: "basketball",
    collectionSlugs: ["court-essentials"],
    priceInr: 8999,
    sizesUk: [7, 8, 9, 10, 11, 12],
    colour: "black",
    inStock: true,
    isNewArrival: true,
    isTopSeller: false,
    colourway: "Black / Fire Red / Cement Grey",
    sku: "DEMO-JD-008",
    description:
      "Development demo entry. Mid-cut court icon with moulded support wings, netted quarter panels, and crimson hits.",
    isDemoData: true,
  },
  {
    id: "demo-09",
    slug: "new-balance-327-black",
    name: "New Balance 327 Black",
    shortTitle: "New Balance 327",
    subtitle: "Black",
    brand: "New Balance",
    category: "running",
    collectionSlugs: ["archival-runners", "daily-rotation"],
    priceInr: 5999,
    sizesUk: [6, 7, 8, 9, 10],
    colour: "black",
    inStock: true,
    isNewArrival: false,
    isTopSeller: false,
    colourway: "Black / Sea Salt",
    sku: "DEMO-NB-009",
    description:
      "Development demo entry. 70s-inspired flared wedge silhouette with oversized N branding and lugged heel wrap.",
    isDemoData: true,
  },
  {
    id: "demo-10",
    slug: "nike-ja-3-volt",
    name: "Nike Ja 3 Volt",
    shortTitle: "Nike Ja 3",
    subtitle: "Volt",
    brand: "Nike",
    category: "basketball",
    collectionSlugs: ["court-essentials"],
    priceInr: 6499,
    sizesUk: [8, 9, 10, 11],
    colour: "yellow",
    inStock: true,
    isNewArrival: true,
    isTopSeller: false,
    colourway: "Volt / Crimson / Black",
    sku: "DEMO-NK-010",
    description:
      "Development demo entry. Lightweight court-first runner engineered for quick lateral cuts and responsive containment.",
    isDemoData: true,
  },
  {
    id: "demo-11",
    slug: "vans-old-skool-black",
    name: "Vans Old Skool Black",
    shortTitle: "Vans Old Skool",
    subtitle: "Black White",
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
