import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SellForm } from "@/components/SellForm";
import { PoundSterling, Clock, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Sell Your Car",
  description:
    "Sell your car to Abbas Autos for a fair, competitive price. Free valuation, fast payment and a hassle-free process.",
};

export default function SellPage() {
  return (
    <>
      <PageHero
        breadcrumb="Sell Your Car"
        eyebrow="Sell to us"
        title="Get a fair price, fast"
        subtitle="Tell us about your car and our buying team will come back with a competitive, no-obligation valuation within one working day."
      />
      <section className="container-lux py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
          <SellForm />
          <div className="space-y-4">
            {[
              { icon: PoundSterling, title: "Competitive offers", body: "We benchmark against live market data to make you a strong, fair offer." },
              { icon: Clock, title: "Same-day payment", body: "Accept your valuation and we pay fast, straight to your bank account." },
              { icon: ShieldCheck, title: "No obligation", body: "The valuation is completely free and you are under no pressure to sell." },
            ].map((c) => (
              <div key={c.title} className="glass rounded-2xl p-6">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-gold/10 text-gold">
                  <c.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg text-white">{c.title}</h3>
                <p className="mt-1.5 text-sm text-chrome/70">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
