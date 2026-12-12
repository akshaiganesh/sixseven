import { HomeHeroShowcase } from "@/components/home/HomeHeroShowcase";
import { CategoryStripSection } from "@/components/home/CategoryStripSection";
import { NewInGridSection } from "@/components/home/NewInGridSection";
import { EditorialLookbookSection } from "@/components/home/EditorialLookbookSection";
import { StoreFaqSection } from "@/components/home/StoreFaqSection";
import { MonochromeMarquee } from "@/components/home/MonochromeMarquee";

export default function HomePage() {
  return (
    <>
      <HomeHeroShowcase />
      <div className="relative z-10 bg-bg">
        <CategoryStripSection />
        <NewInGridSection />
        <EditorialLookbookSection />
        <StoreFaqSection />
        <MonochromeMarquee />
      </div>
    </>
  );
}
