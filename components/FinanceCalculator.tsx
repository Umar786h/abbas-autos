"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { formatPrice, monthlyEstimate } from "@/lib/utils";

export function FinanceCalculator({
  initialPrice = 45000,
  compact = false,
}: {
  initialPrice?: number;
  compact?: boolean;
}) {
  const [price, setPrice] = useState(initialPrice);
  const [depositPct, setDepositPct] = useState(10);
  const [term, setTerm] = useState(60);
  const [apr, setApr] = useState(9.9);

  const deposit = Math.round((price * depositPct) / 100);
  const monthly = useMemo(
    () => monthlyEstimate(price, deposit, apr, term),
    [price, deposit, apr, term]
  );
  const totalPayable = monthly * term + deposit;

  return (
    <div className={`glass rounded-3xl p-6 sm:p-8 ${compact ? "" : "shadow-lux"}`}>
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-7">
          <Slider
            label="Car price"
            value={formatPrice(price)}
            min={10000}
            max={150000}
            step={500}
            raw={price}
            onChange={setPrice}
          />
          <Slider
            label="Deposit"
            value={`${formatPrice(deposit)} · ${depositPct}%`}
            min={0}
            max={50}
            step={1}
            raw={depositPct}
            onChange={setDepositPct}
          />
          <Slider
            label="Term"
            value={`${term} months`}
            min={12}
            max={72}
            step={6}
            raw={term}
            onChange={setTerm}
          />
          <Slider
            label="Representative APR"
            value={`${apr.toFixed(1)}%`}
            min={4.9}
            max={19.9}
            step={0.5}
            raw={apr}
            onChange={setApr}
          />
        </div>

        <div className="flex flex-col justify-center rounded-2xl bg-gradient-to-br from-steel to-obsidian p-6 text-center">
          <p className="text-xs uppercase tracking-widest text-chrome/50">
            Estimated monthly
          </p>
          <motion.p
            key={Math.round(monthly)}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 font-display text-4xl font-bold text-gold sm:text-5xl"
          >
            {formatPrice(monthly)}
          </motion.p>
          <div className="mt-6 space-y-2 border-t border-white/10 pt-4 text-sm">
            <Row label="Amount financed" value={formatPrice(price - deposit)} />
            <Row label="Total payable" value={formatPrice(totalPayable)} />
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-chrome/40">
            Illustrative only. Actual rates depend on status and lender. Abbas
            Autos is a credit broker, not a lender.
          </p>
        </div>
      </div>
    </div>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  raw,
  onChange,
}: {
  label: string;
  value: string;
  min: number;
  max: number;
  step: number;
  raw: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm text-chrome/70">{label}</span>
        <span className="font-display text-sm font-semibold text-white">
          {value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={raw}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-smoke accent-gold"
      />
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-chrome/60">
      <span>{label}</span>
      <span className="font-semibold text-white">{value}</span>
    </div>
  );
}
