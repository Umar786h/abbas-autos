import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  breadcrumb: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/5 pb-14 pt-36">
      <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="container-lux relative">
        <nav className="mb-6 flex items-center gap-1.5 text-xs text-chrome/50">
          <Link href="/" className="hover:text-gold">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-chrome/70">{breadcrumb}</span>
        </nav>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="heading-display mt-3 text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-chrome/70">{subtitle}</p>}
      </div>
    </section>
  );
}
