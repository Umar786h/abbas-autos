import { Hero } from "@/components/Hero";
import { FeaturedVehicles, LatestArrivals } from "@/components/FeaturedVehicles";
import {
  Stats,
  WhyChooseUs,
  Brands,
  Testimonials,
  CTA,
} from "@/components/Sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Brands />
      <FeaturedVehicles />
      <Stats />
      <LatestArrivals />
      <WhyChooseUs />
      <Testimonials />
      <CTA />
    </>
  );
}
