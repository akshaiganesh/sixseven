import { HeroBanner } from "@/components/home/HeroBanner";
import { EditorialSection } from "@/components/home/EditorialSection";
import { DiagonalTickerSection } from "@/components/home/DiagonalTickerSection";
import { TopSellersSection } from "@/components/home/TopSellersSection";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <EditorialSection />
      <DiagonalTickerSection />
      <TopSellersSection />
    </>
  );
}
