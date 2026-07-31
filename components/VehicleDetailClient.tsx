"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  MessageCircle,
  CalendarClock,
  Video,
  Rotate3d,
  Check,
  Gauge,
  Fuel,
  Cog,
  Zap,
  Palette,
  DoorOpen,
  Users,
} from "lucide-react";
import type { Vehicle } from "@/types";
import { BUSINESS, formatMileage, formatPrice, whatsappHref } from "@/lib/utils";
import { CarImage } from "@/components/CarImage";
import { FinanceCalculator } from "@/components/FinanceCalculator";

type Tab = "gallery" | "interior" | "tour";

export function VehicleDetailClient({ vehicle }: { vehicle: Vehicle }) {
  const [tab, setTab] = useState<Tab>("gallery");
  const title = `${vehicle.year} ${vehicle.make} ${vehicle.model}`;

  const specs = [
    { icon: Gauge, label: "Mileage", value: formatMileage(vehicle.mileage) },
    { icon: Fuel, label: "Fuel", value: vehicle.fuel },
    { icon: Cog, label: "Transmission", value: vehicle.transmission },
    { icon: Zap, label: "Power", value: `${vehicle.horsepower} bhp` },
    { icon: Palette, label: "Colour", value: vehicle.colour },
    { icon: DoorOpen, label: "Doors", value: `${vehicle.doors}` },
    { icon: Users, label: "Seats", value: `${vehicle.seats}` },
    { icon: Cog, label: "Engine", value: vehicle.engine },
  ];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
      <div>
        {/* Media */}
        <motion.div
          key={tab}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className={`relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${vehicle.accent}`}
        >
          {tab === "tour" ? (
            <div className="absolute inset-0 flex items-center justify-center p-10 text-center">
              <div>
                <div className="mx-auto grid h-20 w-20 place-items-center rounded-full glass text-violet-light animate-pulse-glow">
                  <Rotate3d className="h-9 w-9" />
                </div>
                <p className="mt-4 font-display text-lg text-white">360° Virtual Tour</p>
                <p className="mt-1 max-w-xs text-sm text-chrome/50">
                  Interactive tour placeholder. Connect your 360° media provider to
                  enable the full walkaround here.
                </p>
              </div>
            </div>
          ) : (
            <>
              <CarImage vehicle={vehicle} priority sizes="(max-width: 1024px) 100vw, 60vw" className={tab === "interior" ? "brightness-90 saturate-125" : ""} />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/50 to-transparent" />
            </>
          )}
          <span className="absolute left-5 top-5 rounded-full bg-obsidian/70 px-3 py-1 text-xs font-semibold text-violet-light backdrop-blur">
            {vehicle.bodyStyle}
          </span>
        </motion.div>

        <div className="mt-3 flex gap-3">
          {([
            ["gallery", "Exterior"],
            ["interior", "Interior"],
            ["tour", "360° Tour"],
          ] as [Tab, string][]).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex-1 rounded-xl border py-3 text-sm font-medium transition-colors ${
                tab === key
                  ? "border-gold bg-gold/10 text-gold"
                  : "border-white/10 text-chrome/60 hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Description */}
        <div className="mt-10">
          <h2 className="heading-display text-2xl">Overview</h2>
          <p className="mt-4 leading-relaxed text-chrome/70">{vehicle.description}</p>
        </div>

        {/* Specs */}
        <div className="mt-10">
          <h2 className="heading-display text-2xl">Specification</h2>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {specs.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-4">
                <s.icon className="h-5 w-5 text-gold" />
                <p className="mt-3 text-[11px] uppercase tracking-wide text-chrome/40">
                  {s.label}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">{s.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="mt-10">
          <h2 className="heading-display text-2xl">Key features</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {vehicle.features.map((f) => (
              <div key={f} className="flex items-center gap-3 text-sm text-chrome/80">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-gold/15 text-gold">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {f}
              </div>
            ))}
          </div>
        </div>

        {/* Finance */}
        <div className="mt-10">
          <h2 className="heading-display mb-5 text-2xl">Finance this car</h2>
          <FinanceCalculator initialPrice={vehicle.price} compact />
        </div>
      </div>

      {/* Sticky action panel */}
      <div className="lg:sticky lg:top-24 lg:h-fit">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong rounded-3xl p-6 shadow-lux"
        >
          <p className="eyebrow">{vehicle.variant}</p>
          <h1 className="heading-display mt-2 text-2xl">{title}</h1>
          <p className="mt-4 font-display text-4xl font-bold text-gold">
            {formatPrice(vehicle.price)}
          </p>
          <p className="mt-1 text-sm text-chrome/50">
            or from {formatPrice(vehicle.price / 60)}/mo representative
          </p>

          <div className="mt-6 space-y-3">
            <a
              href={whatsappHref(`Hi Abbas Autos, I'm interested in the ${title} (${formatPrice(vehicle.price)}). Is it still available?`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold w-full"
            >
              <MessageCircle className="h-4 w-4" />
              Reserve via WhatsApp
            </a>
            <a href={BUSINESS.phoneHref} className="btn-ghost w-full">
              <Phone className="h-4 w-4" />
              Call {BUSINESS.phone}
            </a>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <a
              href={whatsappHref(`Hi, I'd like to book a test drive for the ${title}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1.5 rounded-xl border border-white/10 py-4 text-xs text-chrome/70 transition-colors hover:border-gold/50 hover:text-white"
            >
              <CalendarClock className="h-5 w-5 text-gold" />
              Book test drive
            </a>
            <a
              href={whatsappHref(`Hi, could I get a video walkaround of the ${title}?`)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1.5 rounded-xl border border-white/10 py-4 text-xs text-chrome/70 transition-colors hover:border-gold/50 hover:text-white"
            >
              <Video className="h-5 w-5 text-gold" />
              Video walkaround
            </a>
          </div>

          <div className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm text-chrome/60">
            <p className="flex items-center gap-2">
              <Check className="h-4 w-4 text-gold" /> 150-point inspection passed
            </p>
            <p className="flex items-center gap-2">
              <Check className="h-4 w-4 text-gold" /> Nationwide delivery available
            </p>
            <p className="flex items-center gap-2">
              <Check className="h-4 w-4 text-gold" /> 14-day money-back promise
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
