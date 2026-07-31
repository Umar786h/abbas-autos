export type FuelType = "Petrol" | "Diesel" | "Hybrid" | "Electric";
export type Transmission = "Automatic" | "Manual";
export type BodyStyle =
  | "SUV"
  | "Saloon"
  | "Estate"
  | "Hatchback"
  | "Coupe"
  | "Convertible";

export interface Vehicle {
  slug: string;
  make: string;
  model: string;
  variant: string;
  year: number;
  price: number;
  mileage: number;
  fuel: FuelType;
  transmission: Transmission;
  bodyStyle: BodyStyle;
  engine: string;
  horsepower: number;
  colour: string;
  doors: number;
  seats: number;
  description: string;
  features: string[];
  featured: boolean;
  /** Primary photo (swap these for the client's real inventory shots) */
  image: string;
  /** Tailwind gradient class used as the image fallback tile */
  accent: string;
}
