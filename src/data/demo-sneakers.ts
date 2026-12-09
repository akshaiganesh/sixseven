/**
 * DEVELOPMENT DEMO DATA ONLY
 *
 * This file contains temporary placeholder sneaker entries for frontend
 * layout, filtering, sorting, and pagination testing.
 * These entries do NOT represent actual SIX7 store inventory or live stock.
 * Replace this module with real store inventory / Supabase queries in Phase 3+.
 */

export type SneakerCategory = "basketball" | "lifestyle" | "running" | "classics";

export interface SneakerProduct {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: SneakerCategory;
  collectionSlugs: string[];
  priceInr: number;
  sizesUk: number[];
  inStock: boolean;
  isNewArrival: boolean;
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

export const DEMO_SNEAKERS: SneakerProduct[] = [
  {
    id: "demo-01",
    slug: "nike-ja-3-mink-brown",
    name: "Nike Ja 3 Mink Brown",
    brand: "Nike",
    category: "basketball",
    collectionSlugs: ["court-essentials"],
    priceInr: 4499,
    sizesUk: [7, 8, 9, 10],
    inStock: true,
    isNewArrival: true,
    colourway: "Mink Brown / Black",
    sku: "DEMO-NK-001",
    description:
      "Development demo entry for layout and filter testing. Actual product photography and verified store specifications will be added once inventory is supplied.",
    isDemoData: true,
  },
  {
    id: "demo-02",
    slug: "nike-air-zoom-gt-cut-4-preheat",
    name: "Nike Air Zoom GT Cut 4 Preheat",
    brand: "Nike",
    category: "basketball",
    collectionSlugs: ["court-essentials"],
    priceInr: 4999,
    sizesUk: [8, 9, 10, 11],
    inStock: true,
    isNewArrival: true,
    colourway: "Metallic Blue / Ice",
    sku: "DEMO-NK-002",
    description:
      "Development demo entry for layout and filter testing. Actual product photography and verified store specifications will be added once inventory is supplied.",
    isDemoData: true,
  },
  {
    id: "demo-03",
    slug: "nike-kobe-3-protro-warning-label",
    name: "Nike Kobe 3 Protro Warning Label",
    brand: "Nike",
    category: "basketball",
    collectionSlugs: ["court-essentials"],
    priceInr: 4999,
    sizesUk: [7, 8, 9, 11],
    inStock: true,
    isNewArrival: false,
    colourway: "Purple / Cyan",
    sku: "DEMO-NK-003",
    description:
      "Development demo entry for layout and filter testing. Actual product photography and verified store specifications will be added once inventory is supplied.",
    isDemoData: true,
  },
  {
    id: "demo-04",
    slug: "jordan-4-retro-bred-reimagined",
    name: "Air Jordan 4 Retro Bred Reimagined",
    brand: "Jordan",
    category: "lifestyle",
    collectionSlugs: ["daily-rotation", "court-essentials"],
    priceInr: 5999,
    sizesUk: [6, 7, 8, 9, 10],
    inStock: true,
    isNewArrival: true,
    colourway: "Black / Fire Red / Cement Grey",
    sku: "DEMO-JD-004",
    description:
      "Development demo entry for layout and filter testing. Actual product photography and verified store specifications will be added once inventory is supplied.",
    isDemoData: true,
  },
  {
    id: "demo-05",
    slug: "jordan-1-low-og-shadow",
    name: "Air Jordan 1 Low OG Shadow",
    brand: "Jordan",
    category: "classics",
    collectionSlugs: ["daily-rotation"],
    priceInr: 5499,
    sizesUk: [7, 8, 9, 10, 11],
    inStock: true,
    isNewArrival: false,
    colourway: "Black / Medium Grey / White",
    sku: "DEMO-JD-005",
    description:
      "Development demo entry for layout and filter testing. Actual product photography and verified store specifications will be added once inventory is supplied.",
    isDemoData: true,
  },
  {
    id: "demo-06",
    slug: "new-balance-9060-rain-cloud",
    name: "New Balance 9060 Rain Cloud",
    brand: "New Balance",
    category: "lifestyle",
    collectionSlugs: ["daily-rotation", "archival-runners"],
    priceInr: 4499,
    sizesUk: [6, 7, 8, 9],
    inStock: true,
    isNewArrival: true,
    colourway: "Rain Cloud / Castlerock",
    sku: "DEMO-NB-006",
    description:
      "Development demo entry for layout and filter testing. Actual product photography and verified store specifications will be added once inventory is supplied.",
    isDemoData: true,
  },
  {
    id: "demo-07",
    slug: "new-balance-1906r-metallic-silver",
    name: "New Balance 1906R Metallic Silver",
    brand: "New Balance",
    category: "running",
    collectionSlugs: ["archival-runners"],
    priceInr: 4999,
    sizesUk: [8, 9, 10, 11, 12],
    inStock: true,
    isNewArrival: false,
    colourway: "Silver / Black",
    sku: "DEMO-NB-007",
    description:
      "Development demo entry for layout and filter testing. Actual product photography and verified store specifications will be added once inventory is supplied.",
    isDemoData: true,
  },
  {
    id: "demo-08",
    slug: "asics-gel-kayano-14-cream-black",
    name: "ASICS Gel-Kayano 14 Cream Black",
    brand: "ASICS",
    category: "running",
    collectionSlugs: ["archival-runners", "daily-rotation"],
    priceInr: 5499,
    sizesUk: [7, 8, 9, 10],
    inStock: true,
    isNewArrival: true,
    colourway: "Cream / Black",
    sku: "DEMO-AS-008",
    description:
      "Development demo entry for layout and filter testing. Actual product photography and verified store specifications will be added once inventory is supplied.",
    isDemoData: true,
  },
  {
    id: "demo-09",
    slug: "adidas-samba-og-core-black",
    name: "Adidas Samba OG Core Black",
    brand: "Adidas",
    category: "classics",
    collectionSlugs: ["daily-rotation"],
    priceInr: 4499,
    sizesUk: [6, 7, 8, 9, 10, 11],
    inStock: true,
    isNewArrival: false,
    colourway: "Core Black / Cloud White / Gum",
    sku: "DEMO-AD-009",
    description:
      "Development demo entry for layout and filter testing. Actual product photography and verified store specifications will be added once inventory is supplied.",
    isDemoData: true,
  },
  {
    id: "demo-10",
    slug: "adidas-ae-1-low-best-of-adi",
    name: "Adidas AE 1 Low Best of Adi",
    brand: "Adidas",
    category: "basketball",
    collectionSlugs: ["court-essentials"],
    priceInr: 4999,
    sizesUk: [8, 9, 10],
    inStock: false,
    isNewArrival: false,
    colourway: "Core Black / Cloud White / Lucid Red",
    sku: "DEMO-AD-010",
    description:
      "Development demo entry for layout and filter testing. Actual product photography and verified store specifications will be added once inventory is supplied.",
    isDemoData: true,
  },
  {
    id: "demo-11",
    slug: "nike-dunk-low-panda-retro",
    name: "Nike Dunk Low Retro White Black",
    brand: "Nike",
    category: "classics",
    collectionSlugs: ["daily-rotation"],
    priceInr: 4499,
    sizesUk: [6, 7, 8, 9, 10, 11, 12],
    inStock: true,
    isNewArrival: false,
    colourway: "White / Black",
    sku: "DEMO-NK-011",
    description:
      "Development demo entry for layout and filter testing. Actual product photography and verified store specifications will be added once inventory is supplied.",
    isDemoData: true,
  },
  {
    id: "demo-12",
    slug: "asics-gel-nyc-graphite-grey",
    name: "ASICS Gel-NYC Graphite Grey",
    brand: "ASICS",
    category: "running",
    collectionSlugs: ["archival-runners"],
    priceInr: 5999,
    sizesUk: [7, 8, 9, 10, 11],
    inStock: true,
    isNewArrival: true,
    colourway: "Graphite Grey / Smoke Grey",
    sku: "DEMO-AS-012",
    description:
      "Development demo entry for layout and filter testing. Actual product photography and verified store specifications will be added once inventory is supplied.",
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
