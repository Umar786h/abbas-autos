import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getVehicle, getRelated, vehicles } from "@/data/vehicles";
import { formatPrice } from "@/lib/utils";
import { VehicleDetailClient } from "@/components/VehicleDetailClient";
import { VehicleCard } from "@/components/VehicleCard";
import { VehicleJsonLd } from "@/components/JsonLd";
import { SectionHeading } from "@/components/Sections";

export function generateStaticParams() {
  return vehicles.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const v = getVehicle(slug);
  if (!v) return { title: "Car not found" };
  const title = `${v.year} ${v.make} ${v.model} ${v.variant}`;
  return {
    title,
    description: `${title} for sale at ${formatPrice(v.price)}. ${v.mileage.toLocaleString("en-GB")} miles, ${v.fuel}, ${v.transmission}. ${v.description.slice(0, 110)}`,
    openGraph: {
      title,
      description: `${title} · ${formatPrice(v.price)} · ${v.fuel} · ${v.transmission}`,
      type: "website",
    },
  };
}

export default async function VehiclePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vehicle = getVehicle(slug);
  if (!vehicle) notFound();

  const related = getRelated(slug);

  return (
    <>
      <VehicleJsonLd vehicle={vehicle} />
      <div className="container-lux pt-28">
        <nav className="flex items-center gap-1.5 text-xs text-chrome/50">
          <Link href="/" className="hover:text-gold">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/inventory" className="hover:text-gold">Inventory</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-chrome/70">
            {vehicle.make} {vehicle.model}
          </span>
        </nav>
      </div>

      <section className="container-lux py-10">
        <VehicleDetailClient vehicle={vehicle} />
      </section>

      <section className="container-lux pb-24 pt-6">
        <SectionHeading eyebrow="You may also like" title="Similar cars" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((v, i) => (
            <VehicleCard key={v.slug} vehicle={v} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
