"use client";

import Link from "next/link";
import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  BadgePoundSterling,
  Truck,
  RotateCcw,
  Sparkles,
  Star,
} from "lucide-react";
import { makes } from "@/data/vehicles";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="eyebrow"
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="heading-display mt-3 text-3xl sm:text-4xl lg:text-5xl"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-4 text-chrome/70"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (v) => setVal(Math.floor(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {val.toLocaleString("en-GB")}
      {suffix}
    </span>
  );
}

export function Stats() {
  const stats = [
    { to: 1200, suffix: "+", label: "Cars delivered" },
    { to: 4, suffix: ".9★", label: "Average rating" },
    { to: 98, suffix: "%", label: "Would recommend" },
    { to: 14, suffix: "-day", label: "Money-back promise" },
  ];
  return (
    <section className="border-y border-white/5 bg-graphite/40 py-16">
      <div className="container-lux grid grid-cols-2 gap-8 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="font-display text-4xl font-bold text-gold lg:text-5xl">
              <Counter to={s.to} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-sm text-chrome/60">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  const items = [
    {
      icon: ShieldCheck,
      title: "Fully inspected",
      body: "Every car passes a rigorous 150-point mechanical and cosmetic inspection before it reaches our forecourt.",
    },
    {
      icon: BadgePoundSterling,
      title: "Transparent pricing",
      body: "No hidden fees, no admin charges. The price you see is the price you pay, benchmarked against the market daily.",
    },
    {
      icon: Truck,
      title: "Nationwide delivery",
      body: "We deliver anywhere in mainland UK, fully valeted and ready to drive, at a time that suits you.",
    },
    {
      icon: RotateCcw,
      title: "14-day promise",
      body: "Change your mind? Return your car within 14 days for a full refund. Buying with total confidence.",
    },
  ];
  return (
    <section className="container-lux py-24">
      <SectionHeading
        eyebrow="Why Abbas Autos"
        title="A dealership built around trust"
        subtitle="We obsess over the details so you can enjoy the drive. Here is what sets us apart."
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="card-lux p-6"
          >
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold/10 text-gold">
              <it.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-display text-lg font-semibold text-white">
              {it.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-chrome/70">{it.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function Brands() {
  const row = [...makes, ...makes];
  return (
    <section className="border-y border-white/5 py-12">
      <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.3em] text-chrome/40">
        Marques we specialise in
      </p>
      <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-14 group-hover:[animation-play-state:paused]">
          {row.map((m, i) => (
            <span
              key={`${m}-${i}`}
              className="whitespace-nowrap font-display text-2xl font-semibold text-chrome/40 transition-colors hover:text-violet-light"
            >
              {m}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

const reviews = [
  {
    name: "James Whitfield",
    car: "Porsche Macan GTS",
    quote:
      "From first enquiry to delivery, the entire process was seamless. The car was exactly as described and immaculately presented. Genuinely the best car-buying experience I have had.",
  },
  {
    name: "Priya Sharma",
    car: "Tesla Model 3 Performance",
    quote:
      "I was nervous buying a performance car online, but the team put me completely at ease. Transparent pricing, no pressure, and the 14-day promise sealed it.",
  },
  {
    name: "Daniel O'Connor",
    car: "Audi RS6 Avant",
    quote:
      "Sourced me the exact spec I wanted and handled all the finance in a single afternoon. Delivered to my door in Manchester spotless. Faultless service.",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % reviews.length), 6000);
    return () => clearInterval(t);
  }, []);
  const r = reviews[i];
  return (
    <section className="container-lux py-24">
      <SectionHeading
        center
        eyebrow="Customer stories"
        title="Loved by drivers across the UK"
      />
      <div className="mx-auto mt-12 max-w-3xl">
        <motion.blockquote
          key={i}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-3xl p-8 text-center sm:p-12"
        >
          <div className="mb-5 flex justify-center gap-1 text-gold">
            {Array.from({ length: 5 }).map((_, k) => (
              <Star key={k} className="h-5 w-5 fill-gold" />
            ))}
          </div>
          <p className="font-display text-xl leading-relaxed text-white sm:text-2xl">
            &ldquo;{r.quote}&rdquo;
          </p>
          <footer className="mt-6 text-sm text-chrome/60">
            <span className="font-semibold text-gold">{r.name}</span> · {r.car}
          </footer>
        </motion.blockquote>
        <div className="mt-6 flex justify-center gap-2">
          {reviews.map((_, k) => (
            <button
              key={k}
              aria-label={`Review ${k + 1}`}
              onClick={() => setI(k)}
              className={`h-2 rounded-full transition-all ${
                k === i ? "w-8 bg-gold" : "w-2 bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="container-lux py-24">
      <div className="relative overflow-hidden rounded-3xl border border-gold/20 bg-gradient-to-br from-graphite via-steel to-obsidian p-10 text-center sm:p-16">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-ice/10 blur-3xl" />
        <Sparkles className="mx-auto mb-5 h-8 w-8 text-gold" />
        <h2 className="heading-display mx-auto max-w-2xl text-3xl sm:text-4xl">
          Ready to find your next car?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-chrome/70">
          Browse the collection or speak to our team today. We will help you find
          the right car, on the right terms, with zero pressure.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/inventory" className="btn-gold text-base">
            Explore Inventory
          </Link>
          <Link href="/contact" className="btn-ghost text-base">
            Talk to Us
          </Link>
        </div>
      </div>
    </section>
  );
}
