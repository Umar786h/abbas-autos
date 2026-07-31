"use client";

import Image from "next/image";
import { useState } from "react";
import type { Vehicle } from "@/types";

export function CarImage({
  vehicle,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 33vw",
  className = "",
}: {
  vehicle: Vehicle;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${vehicle.accent} ${className}`}
      >
        <span className="font-display text-xl font-bold text-white/90">
          {vehicle.make}
        </span>
        <span className="text-sm text-white/60">{vehicle.model}</span>
        <span className="mt-2 text-[10px] uppercase tracking-widest text-white/40">
          Photo on request
        </span>
      </div>
    );
  }

  return (
    <Image
      src={vehicle.image}
      alt={`${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.variant}`}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
