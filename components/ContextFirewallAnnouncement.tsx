"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, ArrowRight } from "lucide-react";
import { SETU_URL } from "@/lib/site";

const TEASER_HINTS = [
  "They need better context.",
  "Something underneath the agent layer.",
  "Less noise. Better context. Smarter agents.",
];

export default function ContextFirewallAnnouncement() {
  const [hintIndex, setHintIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHintIndex((prev) => (prev + 1) % TEASER_HINTS.length);
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  const trackClick = () => {
    try {
      // 1. Send tracking event to Setu visitor API
      fetch(`${SETU_URL}/api/visit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: "context_firewall_click",
          source: "hero_announcement",
          path: `${window.location.pathname}?action=click_context_firewall`,
        }),
        keepalive: true,
      }).catch(() => {});

      // 2. Google Analytics / gtag tracking if initialized
      if (typeof window !== "undefined" && (window as any).gtag) {
        (window as any).gtag("event", "context_firewall_click", {
          event_category: "announcement",
          event_label: "hero_top_bar",
          destination: "https://context-firewall.vercel.app/",
        });
      }
    } catch {
      // Analytics must never break navigation
    }
  };

  return (
    <aside
      aria-label="New Product Announcement"
      className="relative w-full max-w-5xl mx-auto"
    >
      {/* Thin one-line strip */}
      <a
        href="https://context-firewall.vercel.app/"
        target="_blank"
        rel="noreferrer noopener"
        onClick={trackClick}
        className="group flex h-8 items-center justify-between gap-3 rounded-full border border-indigo-400/30 bg-gradient-to-r from-indigo-950 via-[#14123a] to-violet-950 px-3 sm:px-4 text-xs shadow-md shadow-indigo-500/10 ring-1 ring-inset ring-white/5 transition-all duration-200 hover:border-violet-300/60 hover:shadow-indigo-500/25"
      >
        <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <span className="relative flex h-1.5 w-1.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          <span className="hidden sm:inline shrink-0 font-mono text-[10px] font-bold tracking-wider text-violet-200/90">
            WE ARE BUILDING
          </span>
          <Shield className="h-3.5 w-3.5 shrink-0 text-violet-300" />
          <span className="shrink-0 font-mono text-xs font-bold tracking-tight text-white">
            Context<span className="bg-gradient-to-r from-sky-300 to-violet-300 bg-clip-text text-transparent">Firewall</span>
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
                className="block truncate text-[11px] font-medium leading-4 text-indigo-100/80"
              >
                {TEASER_HINTS[hintIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </div>

        <span className="flex shrink-0 items-center gap-1 text-[11px] font-semibold text-sky-200 group-hover:text-white">
          Explore
          <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
        </span>
      </a>
    </aside>
  );
}
