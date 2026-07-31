"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, ArrowUp, MessageCircle } from "lucide-react";
import { BUSINESS, whatsappHref } from "@/lib/utils";

export function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="grid h-11 w-11 place-items-center rounded-full glass-strong text-white shadow-lux hover:text-gold"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={BUSINESS.phoneHref}
        aria-label="Call us"
        className="grid h-12 w-12 place-items-center rounded-full glass-strong text-gold shadow-lux transition-transform hover:scale-110 sm:hidden"
      >
        <Phone className="h-5 w-5" />
      </a>

      <a
        href={whatsappHref("Hi Abbas Autos, I'd like to enquire about a car.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp us"
        className="group grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lux transition-transform hover:scale-110"
      >
        <MessageCircle className="h-7 w-7" />
        <span className="absolute right-16 hidden whitespace-nowrap rounded-lg glass-strong px-3 py-1.5 text-sm text-white group-hover:block">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
}
