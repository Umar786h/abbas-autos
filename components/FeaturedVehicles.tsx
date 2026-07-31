import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeatured, vehicles } from "@/data/vehicles";
import { VehicleCard } from "@/components/VehicleCard";
import { SectionHeading } from "@/components/Sections";

export function FeaturedVehicles() {
  const featured = getFeatured();
  return (
    <section className="container-lux py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Featured collection"
          title="Cars worth crossing town for"
        />
        <Link href="/inventory" className="btn-ghost">
          View all {vehicles.length} cars
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((v, i) => (
          <VehicleCard key={v.slug} vehicle={v} index={i} />
        ))}
      </div>
    </section>
  );
}

export function LatestArrivals() {
  const latest = [...vehicles].sort((a, b) => b.year - a.year).slice(0, 3);
  return (
    <section className="container-lux pb-24">
      <SectionHeading
        eyebrow="Just landed"
        title="Latest arrivals"
        subtitle="The newest additions to the Abbas Autos collection, inspected and ready to drive away."
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {latest.map((v, i) => (
          <VehicleCard key={v.slug} vehicle={v} index={i} />
        ))}
      </div>
    </section>
  );
}
