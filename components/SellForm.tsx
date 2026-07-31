"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { CheckCircle2, Upload } from "lucide-react";

const schema = z.object({
  reg: z.string().min(2, "Enter your registration").max(10),
  make: z.string().min(1, "Required"),
  model: z.string().min(1, "Required"),
  year: z.coerce.number().min(1990).max(new Date().getFullYear() + 1),
  mileage: z.coerce.number().min(0, "Enter mileage"),
  name: z.string().min(2, "Enter your name"),
  phone: z.string().min(7, "Enter a valid phone"),
  email: z.string().email("Enter a valid email"),
});

type FormValues = z.infer<typeof schema>;

export function SellForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    // Wire to your API / CRM here. Simulated success for the demo.
    await new Promise((r) => setTimeout(r, 700));
    console.log("Valuation request", data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl p-10 text-center"
      >
        <CheckCircle2 className="mx-auto h-12 w-12 text-gold" />
        <h3 className="mt-4 font-display text-2xl text-white">Request received</h3>
        <p className="mx-auto mt-2 max-w-md text-chrome/70">
          Thank you. Our buying team will review your details and come back with a
          competitive valuation within one working day.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass rounded-3xl p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Registration" error={errors.reg?.message}>
          <input {...register("reg")} placeholder="AB12 CDE" className={input} />
        </Field>
        <Field label="Year" error={errors.year?.message}>
          <input {...register("year")} type="number" placeholder="2021" className={input} />
        </Field>
        <Field label="Make" error={errors.make?.message}>
          <input {...register("make")} placeholder="BMW" className={input} />
        </Field>
        <Field label="Model" error={errors.model?.message}>
          <input {...register("model")} placeholder="M4 Competition" className={input} />
        </Field>
        <Field label="Mileage" error={errors.mileage?.message}>
          <input {...register("mileage")} type="number" placeholder="18000" className={input} />
        </Field>
        <Field label="Your name" error={errors.name?.message}>
          <input {...register("name")} placeholder="Jane Smith" className={input} />
        </Field>
        <Field label="Phone" error={errors.phone?.message}>
          <input {...register("phone")} placeholder="07…" className={input} />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input {...register("email")} placeholder="you@email.com" className={input} />
        </Field>
      </div>

      <label className="mt-5 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 py-6 text-sm text-chrome/50 hover:border-gold/50 hover:text-white">
        <Upload className="h-5 w-5" />
        Upload photos (optional)
        <input type="file" multiple accept="image/*" className="hidden" />
      </label>

      <button type="submit" disabled={isSubmitting} className="btn-gold mt-6 w-full text-base disabled:opacity-60">
        {isSubmitting ? "Sending…" : "Get my valuation"}
      </button>
    </form>
  );
}

const input =
  "w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-3 text-sm text-white placeholder:text-chrome/30 focus:border-gold/60 focus:outline-none";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm text-chrome/70">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}
