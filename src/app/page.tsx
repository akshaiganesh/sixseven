import { DankiesHeroSection } from "@/components/home/DankiesHeroSection";
import { MultiBrandStripSection } from "@/components/home/MultiBrandStripSection";
import { FeaturedRotationSection } from "@/components/home/FeaturedRotationSection";
import { NewArrivalsSection } from "@/components/home/NewArrivalsSection";
import { CollectionsEditorialSection } from "@/components/home/CollectionsEditorialSection";
import { PopularConciergeSection } from "@/components/home/PopularConciergeSection";

export default function HomePage() {
  return (
    <>
      <DankiesHeroSection />
      <MultiBrandStripSection />
      <FeaturedRotationSection />
      <NewArrivalsSection />
      <CollectionsEditorialSection />
      <PopularConciergeSection />
    </>
  );
}
