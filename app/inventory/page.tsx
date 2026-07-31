import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { InventoryClient } from "@/components/InventoryClient";

export const metadata: Metadata = {
  title: "Inventory",
  description:
    "Browse the full Abbas Autos collection of premium used cars. Filter by make, body style, fuel and price to find your perfect car.",
};

export default function InventoryPage() {
  return (
    <>
      <PageHero
        breadcrumb="Inventory"
        eyebrow="The collection"
        title="Find your next car"
        subtitle="Every car is hand-picked, fully inspected and ready to drive away. Use the filters to narrow the search."
      />
      <section className="container-lux py-14">
        <InventoryClient />
      </section>
    </>
  );
}
