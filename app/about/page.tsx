import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { CTA } from "@/components/Sections";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Abbas Autos is a premium independent UK car dealership built on trust, transparency and an obsession with the details.",
};

const values = [
  { title: "Honesty first", body: "We describe every car exactly as it is. No surprises, no small print, no sales pressure." },
  { title: "Quality over quantity", body: "We would rather stock fewer, better cars than fill a forecourt. Every car earns its place." },
  { title: "Customer for life", body: "Our job is not done at handover. We are here for you long after you drive away." },
];

const timeline = [
  { year: "2016", text: "Abbas Autos founded with a single unit and a simple promise: sell cars the honest way." },
  { year: "2019", text: "Moved to our current London showroom and passed 500 happy customers." },
  { year: "2022", text: "Launched nationwide delivery and the 14-day money-back promise." },
  { year: "2025", text: "Crossed 1,200 cars delivered with a 4.9-star average rating." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="About"
        eyebrow="Our story"
        title="Cars, done the honest way"
        subtitle="We started Abbas Autos because buying a car should feel exciting, not stressful. Here is what we stand for."
      />

      <section className="container-lux py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="heading-display text-3xl">Built on trust</h2>
            <p className="mt-4 leading-relaxed text-chrome/70">
              Abbas Autos is an independent, family-run dealership specialising in
              premium performance and luxury cars. We hand-pick every car in our
              collection, put it through a rigorous 150-point inspection, and price
              it fairly against the live market.
            </p>
            <p className="mt-4 leading-relaxed text-chrome/70">
              What sets us apart is not just the cars, it is how we treat people. No
              pressure, no jargon, no hidden fees. Just straight answers and a
              genuine commitment to getting you into the right car on the right
              terms.
            </p>
            <Link href="/inventory" className="btn-gold mt-8">
              Browse the collection
            </Link>
          </div>
          <div className="grid gap-4">
            {values.map((v) => (
              <div key={v.title} className="glass rounded-2xl p-6">
                <h3 className="font-display text-lg text-white">{v.title}</h3>
                <p className="mt-2 text-sm text-chrome/70">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-graphite/40 py-16">
        <div className="container-lux">
          <h2 className="heading-display text-3xl">Our journey</h2>
          <div className="mt-10 space-y-6">
            {timeline.map((t) => (
              <div key={t.year} className="flex gap-6">
                <div className="w-16 shrink-0 font-display text-xl font-bold text-gold">{t.year}</div>
                <div className="flex-1 border-l border-white/10 pb-2 pl-6 text-chrome/70">{t.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
