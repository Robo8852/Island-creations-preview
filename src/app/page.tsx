import { Hero } from "@/components/sections/Hero";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { Trust } from "@/components/sections/Trust";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { AreasServed } from "@/components/sections/AreasServed";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTABanner } from "@/components/shared/CTABanner";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <Trust />
      <GalleryPreview />
      <AreasServed />
      <Testimonials />
      <CTABanner />
    </>
  );
}
