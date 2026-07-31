"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone"),
  message: z.string().min(10, "Tell us a little more"),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    await new Promise((r) => setTimeout(r, 700));
    console.log("Contact enquiry", data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass flex h-full flex-col items-center justify-center rounded-3xl p-10 text-center"
      >
        <CheckCircle2 className="h-12 w-12 text-gold" />
        <h3 className="mt-4 font-display text-2xl text-white">Message sent</h3>
        <p className="mt-2 max-w-sm text-chrome/70">
          Thanks for getting in touch. A member of the team will reply as soon as
          possible, usually within a couple of hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass rounded-3xl p-6 sm:p-8">
      <div className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm text-chrome/70">Name</label>
            <input {...register("name")} placeholder="Jane Smith" className={input} />
            {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
          </div>
          <div>
            <label className="mb-1.5 block text-sm text-chrome/70">Phone</label>
            <input {...register("phone")} placeholder="07…" className={input} />
            {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>}
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-sm text-chrome/70">Email</label>
          <input {...register("email")} placeholder="you@email.com" className={input} />
          {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-sm text-chrome/70">Message</label>
          <textarea
            {...register("message")}
            rows={5}
            placeholder="How can we help?"
            className={`${input} resize-none`}
          />
          {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>}
        </div>
      </div>
      <button type="submit" disabled={isSubmitting} className="btn-gold mt-6 w-full text-base disabled:opacity-60">
        {isSubmitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

const input =
  "w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-3 text-sm text-white placeholder:text-chrome/30 focus:border-gold/60 focus:outline-none";
