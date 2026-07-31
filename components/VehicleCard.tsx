"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Fuel, Gauge, Cog, Zap, ArrowUpRight } from "lucide-react";
import type { Vehicle } from "@/types";
import { formatMileage, formatPrice, monthlyEstimate } from "@/lib/utils";
import { CarImage } from "@/components/CarImage";

export function VehicleCard({ vehicle, index = 0 }: { vehicle: Vehicle; index?: number }) {
  const monthly = monthlyEstimate(vehicle.price, vehicle.price * 0.1, 9.9, 60);
  const ref = useRef<HTMLDivElement>(null);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [7, -7]), { stiffness: 250, damping: 20 });
  const ry = useSpring(useTransform(px, [0, 1], [-7, 7]), { stiffness: 250, damping: 20 });
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const cardGlow = useTransform(
    [gx, gy],
    ([x, y]: string[]) =>
      `radial-gradient(16rem 16rem at ${x} ${y}, rgba(164,75,255,0.25), transparent 60%)`
  );

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
      style={{ perspective: 1000 }}
      className="group"
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="card-lux overflow-hidden"
      >
        <Link href={`/inventory/${vehicle.slug}`} className="block">
          <div className="relative aspect-[16/10] overflow-hidden">
            <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
              <CarImage vehicle={vehicle} />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/10 to-transparent" />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: cardGlow }}
            />
            <div className="absolute left-4 top-4 flex gap-2">
              <span className="rounded-full bg-obsidian/70 px-3 py-1 text-xs font-semibold text-violet-light backdrop-blur">
                {vehicle.year}
              </span>
              {vehicle.fuel === "Electric" && (
                <span className="rounded-full bg-magenta/20 px-3 py-1 text-xs font-semibold text-magenta backdrop-blur">
                  Electric
                </span>
              )}
            </div>
            <div className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full glass text-white opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:neon-ring">
              <ArrowUpRight className="h-4 w-4" />
            </div>
          </div>

          <div className="p-5" style={{ transform: "translateZ(30px)" }}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {vehicle.make} {vehicle.model}
                </h3>
                <p className="text-sm text-chrome/60">{vehicle.variant}</p>
              </div>
              <div className="text-right">
                <p className="font-display text-lg font-bold text-violet-light">
                  {formatPrice(vehicle.price)}
                </p>
                <p className="text-[11px] text-chrome/50">{formatPrice(monthly)}/mo est.</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2 border-t border-white/5 pt-4 text-center">
              <Spec icon={<Gauge className="h-4 w-4" />} label={formatMileage(vehicle.mileage).replace(" mi", "")} sub="miles" />
              <Spec icon={<Fuel className="h-4 w-4" />} label={vehicle.fuel} sub="fuel" />
              <Spec icon={<Cog className="h-4 w-4" />} label={vehicle.transmission.slice(0, 4)} sub="trans" />
              <Spec icon={<Zap className="h-4 w-4" />} label={`${vehicle.horsepower}`} sub="bhp" />
            </div>
          </div>
        </Link>
      </motion.div>
    </motion.article>
  );
}

function Spec({ icon, label, sub }: { icon: React.ReactNode; label: string; sub: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-violet-light/80">{icon}</span>
      <span className="text-xs font-semibold text-white">{label}</span>
      <span className="text-[10px] uppercase tracking-wide text-chrome/40">{sub}</span>
    </div>
  );
}
