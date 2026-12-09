import { DEMO_SNEAKERS } from "@/data/demo-sneakers";
import { HeroBanner } from "@/components/home/HeroBanner";
import { HomeSearchSection } from "@/components/home/HomeSearchSection";
import { ShopByBrandSection } from "@/components/home/ShopByBrandSection";
import { SneakerShowcaseSection } from "@/components/home/SneakerShowcaseSection";
import { WhatsAppCtaBand } from "@/components/home/WhatsAppCtaBand";
import { HomeFaqSection } from "@/components/home/HomeFaqSection";

const BRAND_SECTIONS = [
  { id: "nike-collection", title: "Nike Collection", brand: "Nike" },
  { id: "jordan-collection", title: "Air Jordan Collection", brand: "Jordan" },
  { id: "adidas-collection", title: "Adidas Collection", brand: "Adidas" },
  {
    id: "new-balance-collection",
    title: "New Balance Collection",
    brand: "New Balance",
  },
  { id: "asics-collection", title: "ASICS Collection", brand: "ASICS" },
];

export default function HomePage() {
  const featuredSneakers = DEMO_SNEAKERS.slice(0, 4);
  const newArrivals = DEMO_SNEAKERS.filter((item) => item.isNewArrival).slice(
    0,
    4,
  );

  return (
    <>
      <HeroBanner />
      <HomeSearchSection />
      <ShopByBrandSection />

      <SneakerShowcaseSection
        id="featured-sneakers"
        title="Featured Sneakers"
        products={featuredSneakers}
        viewAllHref="/sneakers"
        viewAllLabel="View All Sneakers"
      />

      {BRAND_SECTIONS.map((section) => {
        const brandProducts = DEMO_SNEAKERS.filter(
          (item) => item.brand === section.brand,
        ).slice(0, 4);
        if (brandProducts.length === 0) return null;

        return (
          <SneakerShowcaseSection
            key={section.id}
            id={section.id}
            title={section.title}
            products={brandProducts}
            viewAllHref={`/sneakers?brand=${encodeURIComponent(section.brand)}`}
            viewAllLabel={`View All ${section.brand}`}
          />
        );
      })}

      <SneakerShowcaseSection
        id="new-arrivals"
        title="New Arrivals"
        products={newArrivals}
        viewAllHref="/sneakers?sort=newest"
        viewAllLabel="View New Arrivals"
      />

      <WhatsAppCtaBand />
      <HomeFaqSection />
    </>
  );
}
