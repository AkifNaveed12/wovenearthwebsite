import { HeroSlideshow } from "@/components/home/hero-client";
import { EditorialGrid } from "@/components/home/editorial-grid";
import { NewArrivalsSection } from "@/components/home/new-arrivals-section";
import { TopPicksSection } from "@/components/home/top-picks-section";
import { BestsellersSection } from "@/components/home/bestsellers-section";
import { ProductCarousel } from "@/components/home/product-carousel";
import { ServiceStrip } from "@/components/home/service-strip";
import { FaqSection } from "@/components/home/faq-section";
import { FloatingControls } from "@/components/home/floating-controls";

export default function HomePage() {
  return (
    <>
      <HeroSlideshow />
      <EditorialGrid />
      <NewArrivalsSection />
      <TopPicksSection />
      <BestsellersSection />
      <ProductCarousel />
      <ServiceStrip />
      <FaqSection />
      <FloatingControls />
    </>
  );
}
