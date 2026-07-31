import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { FinanceCalculator } from "@/components/FinanceCalculator";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Car Finance",
  description:
    "Flexible, transparent car finance from Abbas Autos. Estimate your monthly payments with our finance calculator and apply in minutes.",
};

const points = [
  "Representative APR from 4.9%",
  "Terms from 12 to 72 months",
  "No hidden fees or admin charges",
  "Decision in principle in minutes",
  "Part-exchange welcome",
  "Applications considered from all credit profiles",
];

export default function FinancePage() {
  return (
    <>
      <PageHero
        breadcrumb="Finance"
        eyebrow="Finance"
        title="Drive now, spread the cost"
        subtitle="Tailored finance built around your budget. Move the sliders to see how affordable your next car could be."
      />
      <section className="container-lux py-14">
        <FinanceCalculator />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {points.map((p) => (
            <div key={p} className="glass flex items-center gap-3 rounded-2xl p-5 text-sm text-chrome/80">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-gold" />
              {p}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
