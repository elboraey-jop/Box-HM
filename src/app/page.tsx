import { HeroSection } from "@/components/HeroSection";
import { BrandMarquee } from "@/components/BrandMarquee";
import { FeaturedDrops } from "@/components/FeaturedDrops";
import { CatalogSection } from "@/components/CatalogSection";
import { QualityLayers } from "@/components/QualityLayers";
import { OrderSteps } from "@/components/OrderSteps";
import { BranchesAndStory } from "@/components/BranchesAndStory";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandMarquee />
      <FeaturedDrops />
      <CatalogSection />
      <QualityLayers />
      <OrderSteps />
      <BranchesAndStory />
    </>
  );
}
