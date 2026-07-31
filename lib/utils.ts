import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatMileage(value: number): string {
  return `${new Intl.NumberFormat("en-GB").format(value)} mi`;
}

/**
 * Simple representative monthly finance estimate (illustrative only).
 * Flat APR on the amount financed after deposit, spread over the term.
 */
export function monthlyEstimate(
  price: number,
  deposit: number,
  apr: number,
  months: number
): number {
  const principal = Math.max(price - deposit, 0);
  const monthlyRate = apr / 100 / 12;
  if (monthlyRate === 0) return principal / months;
  const factor = Math.pow(1 + monthlyRate, months);
  return (principal * monthlyRate * factor) / (factor - 1);
}

export const BUSINESS = {
  name: "Abbas Autos",
  phone: "+44 7877 665732",
  phoneHref: "tel:+447877665732",
  whatsapp: "447877665732",
  email: "sales@abbasautos.co.uk",
  address: "Unit 7, Vauxhall Trade Park, London, SE11 5RH",
  hours: "Mon–Sat: 9:00–18:30 · Sun: 10:00–16:00",
  url: "https://abbasautos.co.uk",
} as const;

export function whatsappHref(message: string): string {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}
