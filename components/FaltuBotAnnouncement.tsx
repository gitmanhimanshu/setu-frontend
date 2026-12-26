"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

const FALTU_BOT_URL = "https://faltu.mimanasa.online/";

const TEASER_HINTS = [
  "Job hunt se thak gaye? Aao, thoda time barbaad karo.",
  "Kuch bhi poochho. Jawaab kaam ka nahi milega.",
  "HR ka reply nahi aaya? Yeh turant reply karta hai.",
];

export default function FaltuBotAnnouncement() {
  const [hintIndex, setHintIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHintIndex((prev) => (prev + 1) % TEASER_HINTS.length);
    }, 4200);
    return () => clearInterval(interval);
  }, []);

  const trackClick = () => {
    try {
      if (typeof window !== "undefined" && (window as any).gtag) {
        (window as any).gtag("event", "faltu_bot_click", {
          event_category: "announcement",
          event_label: "hero_top_bar",
          destination: FALTU_BOT_URL,
        });
      }
    } catch {
      // Analytics must never break navigation
    }
  };

  return (
    <aside aria-label="Also built by us: Faltu Bot" className="relative w-full max-w-5xl mx-auto">
      <a
        href={FALTU_BOT_URL}
        target="_blank"
        rel="noopener"
        onClick={trackClick}
        className="group flex h-8 items-center justify-between gap-3 rounded-full border border-amber-400/30 bg-gradient-to-r from-[#3b1a06] via-[#43150f] to-[#4a1026] px-3 sm:px-4 text-xs shadow-md shadow-amber-500/10 ring-1 ring-inset ring-white/5 transition-all duration-200 hover:border-amber-300/60 hover:shadow-amber-500/25"
      >
        <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
          <span className="hidden sm:inline shrink-0 font-mono text-[10px] font-bold tracking-wider text-amber-200/90">
            WE ALSO BUILT
          </span>
          <MessageCircle className="h-3.5 w-3.5 shrink-0 text-amber-300" />
          <span className="shrink-0 font-mono text-xs font-bold tracking-tight text-white">
            Faltu<span className="text-amber-300">Bot</span>
          </span>
          <span className="hidden md:inline text-white/20">|</span>
          <span className="hidden md:block h-4 min-w-0 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={hintIndex}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="block truncate text-[11px] font-medium leading-4 text-amber-50/80"
              >
                {TEASER_HINTS[hintIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </div>

        <span className="flex shrink-0 items-center gap-1 text-[11px] font-semibold text-amber-200 group-hover:text-white">
          Masti karo
          <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
        </span>
      </a>
    </aside>
  );
}
