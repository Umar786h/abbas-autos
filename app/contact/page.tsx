import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { BUSINESS, whatsappHref } from "@/lib/utils";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Abbas Autos. Call, email, WhatsApp or visit our London showroom. We are here to help you find your next car.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumb="Contact"
        eyebrow="Get in touch"
        title="We would love to help"
        subtitle="Questions about a car, finance or part-exchange? Reach out however suits you best."
      />
      <section className="container-lux py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_400px]">
          <ContactForm />
          <div className="space-y-4">
            <a href={BUSINESS.phoneHref} className="glass flex items-center gap-4 rounded-2xl p-5 transition-colors hover:border-gold/40">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/10 text-gold"><Phone className="h-5 w-5" /></span>
              <span>
                <span className="block text-xs uppercase tracking-wide text-chrome/40">Call us</span>
                <span className="font-semibold text-white">{BUSINESS.phone}</span>
              </span>
            </a>
            <a href={whatsappHref("Hi Abbas Autos, I'd like to ask a question.")} target="_blank" rel="noopener noreferrer" className="glass flex items-center gap-4 rounded-2xl p-5 transition-colors hover:border-gold/40">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#25D366]/15 text-[#25D366]"><MessageCircle className="h-5 w-5" /></span>
              <span>
                <span className="block text-xs uppercase tracking-wide text-chrome/40">WhatsApp</span>
                <span className="font-semibold text-white">Message us instantly</span>
              </span>
            </a>
            <a href={`mailto:${BUSINESS.email}`} className="glass flex items-center gap-4 rounded-2xl p-5 transition-colors hover:border-gold/40">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/10 text-gold"><Mail className="h-5 w-5" /></span>
              <span>
                <span className="block text-xs uppercase tracking-wide text-chrome/40">Email</span>
                <span className="font-semibold text-white">{BUSINESS.email}</span>
              </span>
            </a>
            <div className="glass flex items-start gap-4 rounded-2xl p-5">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/10 text-gold"><MapPin className="h-5 w-5" /></span>
              <span>
                <span className="block text-xs uppercase tracking-wide text-chrome/40">Visit us</span>
                <span className="font-semibold text-white">{BUSINESS.address}</span>
              </span>
            </div>
            <div className="glass flex items-start gap-4 rounded-2xl p-5">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/10 text-gold"><Clock className="h-5 w-5" /></span>
              <span>
                <span className="block text-xs uppercase tracking-wide text-chrome/40">Opening hours</span>
                <span className="font-semibold text-white">Mon–Sat 9:00–18:30 · Sun 10:00–16:00</span>
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-white/10">
          <iframe
            title="Abbas Autos location"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-0.13%2C51.48%2C-0.10%2C51.50&layer=mapnik"
            className="h-80 w-full"
            loading="lazy"
          />
        </div>
      </section>
    </>
  );
}
