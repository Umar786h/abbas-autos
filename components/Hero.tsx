"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";

const HERO_IMG =
  "https://images.unsplash.com/photo-1625727297661-cffed26d3518?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const glow = useTransform([mx, my], ([x, y]: number[]) =>
    `radial-gradient(40rem 40rem at ${x * 100}% ${y * 100}%, rgba(164,75,255,0.20), transparent 60%)`
  );

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const carY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 140]), {
    stiffness: 120,
    damping: 30,
  });
  const carScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
    >
      {/* Neon perspective grid floor */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 [perspective:600px]"
      >
        <div className="absolute inset-0 origin-bottom [transform:rotateX(70deg)] bg-grid-neon bg-[length:48px_48px] animate-grid-pan opacity-60" />
      </div>

      {/* Mouse-follow glow */}
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: glow }} />

      {/* Floating orbs */}
      <div className="pointer-events-none absolute -left-20 top-24 h-72 w-72 rounded-full bg-magenta/10 blur-3xl animate-float" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-violet/15 blur-3xl animate-float [animation-delay:2s]" />

      <div className="container-lux relative z-10 grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        <motion.div style={{ y: textY, opacity: fade }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-medium text-violet-light"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Hand-picked. Fully inspected. Ready to drive.
          </motion.div>

          <h1 className="heading-display text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            {["Drive the", "future."].map((line, i) => (
              <motion.span
                key={line}
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.8, delay: 0.1 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={i === 1 ? "block gold-text" : "block"}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-6 max-w-xl text-lg text-chrome/80"
          >
            Abbas Autos brings you a curated collection of the UK&apos;s finest
            performance and luxury cars, with transparent pricing, flexible
            finance and a buying experience built entirely around you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.52 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link href="/inventory" className="btn-gold text-base">
              Browse Inventory <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/finance" className="btn-ghost text-base">
              Calculate Finance
            </Link>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-12 grid max-w-md grid-cols-3 gap-6"
          >
            {[
              ["4.9★", "Customer rating"],
              ["1,200+", "Cars delivered"],
              ["14-day", "Money-back promise"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="font-display text-2xl font-bold text-white">{v}</dt>
                <dd className="mt-1 text-xs text-chrome/60">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Cinematic real-car reveal */}
        <motion.div style={{ y: carY, scale: carScale }} className="relative">
          <motion.div
            initial={{ opacity: 0, x: 80, clipPath: "inset(0 0 0 100%)" }}
            animate={{ opacity: 1, x: 0, clipPath: "inset(0 0 0 0%)" }}
            transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 neon-ring"
          >
            <Image
              src={HERO_IMG}
              alt="Featured luxury performance car"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
            {/* Scanline sweep */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-violet/25 to-transparent animate-scan" />
            </div>
            <div className="absolute bottom-4 left-4 rounded-xl glass px-4 py-2">
              <p className="text-xs text-chrome/60">Now in stock</p>
              <p className="font-display text-sm font-semibold text-white">Performance collection</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        style={{ opacity: fade }}
        className="absolute inset-x-0 bottom-6 flex justify-center"
      >
        <div className="flex flex-col items-center gap-1 text-chrome/40">
          <span className="text-[11px] uppercase tracking-widest">Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 h-32 bg-dark-fade" />
    </section>
  );
}
