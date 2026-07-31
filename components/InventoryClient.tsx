"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { vehicles, makes, bodyStyles, fuelTypes } from "@/data/vehicles";
import { VehicleCard } from "@/components/VehicleCard";

type Sort = "featured" | "price-asc" | "price-desc" | "year-desc" | "mileage-asc";

const ALL = "All";

export function InventoryClient() {
  const [query, setQuery] = useState("");
  const [make, setMake] = useState(ALL);
  const [body, setBody] = useState(ALL);
  const [fuel, setFuel] = useState(ALL);
  const [maxPrice, setMaxPrice] = useState(150000);
  const [sort, setSort] = useState<Sort>("featured");
  const [showFilters, setShowFilters] = useState(false);

  const results = useMemo(() => {
    let out = vehicles.filter((v) => {
      const q = query.toLowerCase();
      const matchesQuery =
        !q ||
        `${v.make} ${v.model} ${v.variant}`.toLowerCase().includes(q);
      return (
        matchesQuery &&
        (make === ALL || v.make === make) &&
        (body === ALL || v.bodyStyle === body) &&
        (fuel === ALL || v.fuel === fuel) &&
        v.price <= maxPrice
      );
    });

    out = [...out].sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "year-desc":
          return b.year - a.year;
        case "mileage-asc":
          return a.mileage - b.mileage;
        default:
          return Number(b.featured) - Number(a.featured);
      }
    });
    return out;
  }, [query, make, body, fuel, maxPrice, sort]);

  const reset = () => {
    setQuery("");
    setMake(ALL);
    setBody(ALL);
    setFuel(ALL);
    setMaxPrice(150000);
    setSort("featured");
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      <button
        onClick={() => setShowFilters((v) => !v)}
        className="btn-ghost w-full lg:hidden"
      >
        <SlidersHorizontal className="h-4 w-4" />
        {showFilters ? "Hide filters" : "Show filters"}
      </button>

      <aside
        className={`${showFilters ? "block" : "hidden"} h-fit space-y-6 lg:sticky lg:top-24 lg:block`}
      >
        <div className="glass rounded-2xl p-5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-chrome/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search make or model"
              className="w-full rounded-xl border border-white/10 bg-obsidian/60 py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-chrome/40 focus:border-gold/60 focus:outline-none"
            />
          </div>
        </div>

        <div className="glass space-y-5 rounded-2xl p-5">
          <FilterGroup label="Make" options={[ALL, ...makes]} value={make} onChange={setMake} />
          <FilterGroup label="Body style" options={[ALL, ...bodyStyles]} value={body} onChange={setBody} />
          <FilterGroup label="Fuel" options={[ALL, ...fuelTypes]} value={fuel} onChange={setFuel} />

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm text-chrome/70">Max price</span>
              <span className="font-display text-sm font-semibold text-white">
                £{maxPrice.toLocaleString("en-GB")}
              </span>
            </div>
            <input
              type="range"
              min={20000}
              max={150000}
              step={5000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-smoke accent-gold"
            />
          </div>

          <button onClick={reset} className="flex items-center gap-1.5 text-xs text-chrome/50 hover:text-gold">
            <X className="h-3.5 w-3.5" /> Reset all filters
          </button>
        </div>
      </aside>

      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-chrome/60">
            Showing <span className="font-semibold text-white">{results.length}</span> of{" "}
            {vehicles.length} cars
          </p>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="rounded-xl border border-white/10 bg-obsidian/60 px-4 py-2.5 text-sm text-white focus:border-gold/60 focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="year-desc">Newest first</option>
            <option value="mileage-asc">Lowest mileage</option>
          </select>
        </div>

        {results.length === 0 ? (
          <div className="glass rounded-2xl p-12 text-center">
            <p className="font-display text-lg text-white">No cars match your search</p>
            <p className="mt-2 text-sm text-chrome/60">
              Try widening your filters or reset them to see the full collection.
            </p>
            <button onClick={reset} className="btn-gold mt-6">
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((v, i) => (
              <VehicleCard key={v.slug} vehicle={v} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FilterGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <p className="mb-2 text-sm text-chrome/70">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            onClick={() => onChange(o)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              value === o
                ? "border-gold bg-gold/15 text-gold"
                : "border-white/10 text-chrome/60 hover:border-white/30 hover:text-white"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}
