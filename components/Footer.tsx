import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { BUSINESS } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-graphite/60">
      <div className="container-lux grid gap-10 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-gold-sheen bg-[length:200%_auto] text-obsidian">
              <span className="font-display text-lg font-extrabold">A</span>
            </span>
            <span className="font-display text-lg font-bold text-white">
              Abbas<span className="text-gold"> Autos</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-chrome/60">
            A premium independent car dealership delivering exceptional cars and
            an exceptional buying experience across the UK.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-chrome/60">
            {[
              ["/inventory", "Inventory"],
              ["/finance", "Finance"],
              ["/sell-your-car", "Sell Your Car"],
              ["/about", "About"],
              ["/contact", "Contact"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="transition-colors hover:text-gold">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Get in touch
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-chrome/60">
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-gold" />
              <a href={BUSINESS.phoneHref} className="hover:text-gold">
                {BUSINESS.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-gold" />
              <a href={`mailto:${BUSINESS.email}`} className="hover:text-gold">
                {BUSINESS.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{BUSINESS.address}</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Opening hours
          </h3>
          <div className="mt-4 flex items-start gap-3 text-sm text-chrome/60">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            <div>
              <p>Mon–Sat: 9:00 – 18:30</p>
              <p>Sun: 10:00 – 16:00</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container-lux flex flex-col items-center justify-between gap-3 py-6 text-xs text-chrome/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Abbas Autos. All rights reserved.</p>
          <p>
            Finance figures are illustrative and subject to status. Abbas Autos
            acts as a credit broker, not a lender.
          </p>
        </div>
      </div>
    </footer>
  );
}
