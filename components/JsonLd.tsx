import { BUSINESS, formatPrice } from "@/lib/utils";
import type { Vehicle } from "@/types";

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function DealerJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "AutoDealer",
        name: BUSINESS.name,
        url: BUSINESS.url,
        telephone: BUSINESS.phone,
        email: BUSINESS.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Unit 7, Vauxhall Trade Park",
          addressLocality: "London",
          postalCode: "SE11 5RH",
          addressCountry: "GB",
        },
        openingHours: "Mo-Sa 09:00-18:30, Su 10:00-16:00",
        priceRange: "£££",
        areaServed: "United Kingdom",
      }}
    />
  );
}

export function VehicleJsonLd({ vehicle }: { vehicle: Vehicle }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Car",
        name: `${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.variant}`,
        brand: { "@type": "Brand", name: vehicle.make },
        model: vehicle.model,
        vehicleModelDate: vehicle.year,
        mileageFromOdometer: {
          "@type": "QuantitativeValue",
          value: vehicle.mileage,
          unitCode: "SMI",
        },
        fuelType: vehicle.fuel,
        vehicleTransmission: vehicle.transmission,
        color: vehicle.colour,
        numberOfDoors: vehicle.doors,
        description: vehicle.description,
        offers: {
          "@type": "Offer",
          price: vehicle.price,
          priceCurrency: "GBP",
          availability: "https://schema.org/InStock",
          priceValidUntil: `${new Date().getFullYear() + 1}-12-31`,
          seller: { "@type": "AutoDealer", name: BUSINESS.name },
        },
        description_price: formatPrice(vehicle.price),
      }}
    />
  );
}
