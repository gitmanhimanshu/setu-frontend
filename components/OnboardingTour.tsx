"use client";

import Link from "next/link";
import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Compass, Sparkles, X, Zap } from "lucide-react";

const STORAGE_KEY = "setu_onboarding_v1_done";

interface TourStep {
  id: string;
  selector: string;
  fallbackSelector: string;
  title: string;
  body: string;
  ctaHref: string;
  ctaLabel: string;
}

const TOUR_STEPS: TourStep[] = [
  {
    id: "how-to-use",
    selector: '[data-tour="how-to-use"]',
    fallbackSelector: '[data-tour="how-to-use-hero"]',
    title: "Start here: How to Use",
    body: "Step-by-step playbook for the free job pipeline (Remotive, Arbeitnow, Remote OK, HN), ready-to-copy prompts, and high-reply habits.",
    ctaHref: "/how-to-use",
    ctaLabel: "Open How to Use",
  },
  {
    id: "tutorials",
    selector: '[data-tour="tutorials"]',
    fallbackSelector: '[data-tour="mobile-menu"]',
    title: "Next: Watch Video Tutorials",
    body: "See quick real walkthroughs for connecting Claude/ChatGPT, sending from a job screenshot, and automating follow-ups.",
    ctaHref: "/tutorials",
    ctaLabel: "Watch Tutorials",
  },
  {
    id: "get-started",
    selector: '[data-tour="get-started"]',
    fallbackSelector: '[data-tour="get-started-hero"]',
    title: "Connect Setu in 60 Seconds",
    body: "Copy one hosted MCP URL into Claude, ChatGPT, or Cursor and authorize send-only Gmail access.",
    ctaHref: "/docs",
    ctaLabel: "Go to Docs",
  },
  {
    id: "tools",
    selector: '[data-tour="tools"]',
    fallbackSelector: '[data-tour="mobile-menu"]',
    title: "Explore All 19 MCP Tools",
    body: "Built-in search_jobs, find_company_emails, verify_hr_emails, send_application, and same-thread follow-ups.",
    ctaHref: "/docs/tools",
    ctaLabel: "Browse Tools",
  },
  {
    id: "dashboard",
    selector: '[data-tour="dashboard"]',
    fallbackSelector: '[data-tour="mobile-menu"]',
    title: "Track Opens & Follow-ups",
    body: "Know the exact moment a recruiter views your resume so you can follow up inside the same Gmail thread.",
    ctaHref: "/dashboard",
    ctaLabel: "Open Dashboard",
  },
];

interface TargetBox {
  top: number;
  left: number;
  width: number;
  height: number;
}

function resolveTargetEl(step: TourStep): HTMLElement | null {
  if (typeof window === "undefined") return null;
  const primary = document.querySelector<HTMLElement>(step.selector);
  const fallback = document.querySelector<HTMLElement>(step.fallbackSelector);

  for (const el of [primary, fallback]) {
    if (!el) continue;
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      return el;
    }
  }
  return null;
}

export default function OnboardingTour() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [rect, setRect] = useState<TargetBox | null>(null);
  const [vp, setVp] = useState({ width: 1280, height: 800 });

  const step = TOUR_STEPS[stepIdx];

  const syncPosition = useCallback(() => {
    setVp({ width: window.innerWidth, height: window.innerHeight });
    const el = resolveTargetEl(TOUR_STEPS[stepIdx]);
    if (!el) {
      setRect(null);
      return;
    }
    const r = el.getBoundingClientRect();
    setRect({ top: r.top, left: r.left, width: r.width, height: r.height });
  }, [stepIdx]);

  useEffect(() => {
    if (!open) return;
    const el = resolveTargetEl(TOUR_STEPS[stepIdx]);
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.top < 0 || r.bottom > window.innerHeight) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }, [open, stepIdx]);

  useEffect(() => {
    setMounted(true);
    try {
      const forceTour =
        typeof window !== "undefined" &&
        new URLSearchParams(window.location.search).get("tour") === "1";
      const seen = localStorage.getItem(STORAGE_KEY);
      if (forceTour || !seen) {
        const timer = setTimeout(() => {
          setStepIdx(0);
          setOpen(true);
        }, forceTour ? 250 : 650);
        return () => clearTimeout(timer);
      }
    } catch {
      // Ignore storage failures in restricted browsers.
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    syncPosition();
    window.addEventListener("resize", syncPosition);
    window.addEventListener("scroll", syncPosition, { passive: true });
    return () => {
      window.removeEventListener("resize", syncPosition);
      window.removeEventListener("scroll", syncPosition);
    };
  }, [open, syncPosition]);

  const finishTour = useCallback(() => {
    setOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors.
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finishTour();
      if (e.key === "ArrowRight") {
        setStepIdx((i) => (i < TOUR_STEPS.length - 1 ? i + 1 : i));
      }
      if (e.key === "ArrowLeft") {
        setStepIdx((i) => (i > 0 ? i - 1 : i));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, finishTour]);

  const handleNext = () => {
    if (stepIdx < TOUR_STEPS.length - 1) {
      setStepIdx((i) => i + 1);
    } else {
      finishTour();
    }
  };

  const handlePrev = () => {
    if (stepIdx > 0) setStepIdx((i) => i - 1);
  };

  const startTour = () => {
    setStepIdx(0);
    setOpen(true);
  };

  if (!mounted) return null;

  // Compute safe popover & arrow coordinates
  const cardWidth = Math.min(340, Math.max(260, vp.width - 24));
  const targetCenterX = rect ? rect.left + rect.width / 2 : vp.width / 2;
  const placeBelow = !rect || rect.top + rect.height + 260 < vp.height;

  const cardLeft = Math.max(
    12,
    Math.min(targetCenterX - cardWidth / 2, vp.width - cardWidth - 12)
  );
  const arrowGap = 46;
  const cardTop = rect
    ? placeBelow
      ? Math.min(rect.top + rect.height + arrowGap, vp.height - 230)
      : Math.max(12, rect.top - arrowGap - 205)
    : Math.max(80, vp.height / 2 - 110);

  // Horizontal offset of target center relative to the card (so arrow always aligns with target)
  const arrowAnchorX = Math.max(24, Math.min(targetCenterX - cardLeft, cardWidth - 24));

  const pad = 6;

  return (
    <>
      {/* Subtle floating pills (bottom-left so they never overlap FloatingVideo on bottom-right) */}
      {!open && (
        <div className="fixed bottom-3 left-3 sm:bottom-4 sm:left-4 z-40 flex items-center gap-2 max-w-[calc(100vw-1.5rem)]">
          <button
            type="button"
            onClick={startTour}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/95 backdrop-blur-md text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] shadow-[var(--shadow-md)] transition-all whitespace-nowrap"
            title="Replay quick guided tour"
          >
            <Compass size={13} className="text-[var(--accent)]" />
            Quick tour
          </button>
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[var(--accent)]/40 bg-[var(--surface)]/95 backdrop-blur-md text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:bg-[var(--accent)]/10 shadow-[var(--shadow-md)] transition-all whitespace-nowrap"
            title="See live autopilot apply demo & interactive walkthrough"
          >
            <Zap size={13} className="text-[var(--accent)]" />
            How it works
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[var(--good)] animate-pulse" />
          </Link>
        </div>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            key="onboarding-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70]"
            role="dialog"
            aria-modal="true"
            aria-label="Setu quick onboarding tour"
          >
            {/* SVG backdrop with rounded spotlight cutout */}
            <svg
              className="fixed inset-0 w-full h-full cursor-pointer"
              onClick={finishTour}
              aria-hidden="true"
            >
              <defs>
                <mask id="setu-tour-mask">
                  <rect width="100%" height="100%" fill="white" />
                  {rect && (
                    <rect
                      x={rect.left - pad}
                      y={rect.top - pad}
                      width={rect.width + pad * 2}
                      height={rect.height + pad * 2}
                      rx={999}
                      fill="black"
                    />
                  )}
                </mask>
              </defs>
              <rect
                width="100%"
                height="100%"
                fill="rgba(5, 8, 15, 0.58)"
                mask="url(#setu-tour-mask)"
              />
            </svg>

            {/* Pulsing spotlight border ring around the highlighted target */}
            {rect && (
              <motion.div
                layout
                transition={{ type: "spring", stiffness: 320, damping: 28 }}
                className="fixed pointer-events-none rounded-full border-2 border-[var(--accent)] shadow-[0_0_0_4px_rgba(42,120,214,0.28),0_0_24px_rgba(42,120,214,0.55)]"
                style={{
                  top: rect.top - pad,
                  left: rect.left - pad,
                  width: rect.width + pad * 2,
                  height: rect.height + pad * 2,
                }}
              >
                <span className="absolute inset-0 rounded-full animate-ping bg-[var(--accent)]/20" />
              </motion.div>
            )}

            {/* Animated Tooltip Card + Pointing Arrow */}
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: placeBelow ? 10 : -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 340, damping: 28 }}
              style={{
                top: cardTop,
                left: cardLeft,
                width: cardWidth,
              }}
              className="fixed z-[75] rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
            >
              {/* Animated SVG Arrow pointing directly at the highlighted nav/hero button */}
              {rect && (
                <motion.div
                  animate={{ y: placeBelow ? [0, -7, 0] : [0, 7, 0] }}
                  transition={{ repeat: Infinity, duration: 1.25, ease: "easeInOut" }}
                  style={{
                    left: arrowAnchorX - 18,
                    ...(placeBelow ? { top: -44 } : { bottom: -44 }),
                  }}
                  className="absolute pointer-events-none select-none"
                  aria-hidden="true"
                >
                  <svg
                    width="36"
                    height="42"
                    viewBox="0 0 36 42"
                    fill="none"
                    className={placeBelow ? "" : "rotate-180"}
                  >
                    <path
                      d="M18 39 C16 28, 20 18, 18 6"
                      stroke="var(--accent)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M9 14 L18 4 L27 14"
                      stroke="var(--accent)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>
              )}

              {/* Header */}
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--accent)]/12 text-[var(--accent)] text-[11px] font-semibold">
                  <Sparkles size={11} />
                  Step {stepIdx + 1} of {TOUR_STEPS.length}
                </span>
                <button
                  type="button"
                  onClick={finishTour}
                  className="p-1 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-2)] transition-colors"
                  aria-label="Close onboarding tour"
                >
                  <X size={15} />
                </button>
              </div>

              <h3 className="mt-3 text-base font-semibold tracking-tight text-[var(--text-primary)]">
                {step.title}
              </h3>
              <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                {step.body}
              </p>

              {/* Progress dots */}
              <div className="mt-4 flex items-center gap-1.5">
                {TOUR_STEPS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStepIdx(idx)}
                    aria-label={`Jump to step ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === stepIdx
                        ? "w-5 bg-[var(--accent)]"
                        : "w-1.5 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]"
                    }`}
                  />
                ))}
              </div>

              {/* Footer buttons */}
              <div className="mt-4 pt-3 border-t border-[var(--border)] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Link
                    href={step.ctaHref}
                    onClick={finishTour}
                    className="text-xs font-medium text-[var(--accent)] hover:underline underline-offset-4"
                  >
                    {step.ctaLabel} ↗
                  </Link>
                </div>

                <div className="flex items-center gap-1.5">
                  {stepIdx === 0 ? (
                    <button
                      type="button"
                      onClick={finishTour}
                      className="px-2.5 py-1.5 rounded-lg text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      Skip
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--border)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      <ArrowLeft size={12} />
                      Back
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[var(--text-primary)] text-[var(--plane)] text-xs font-medium hover:opacity-90 transition-opacity"
                  >
                    {stepIdx < TOUR_STEPS.length - 1 ? (
                      <>
                        Next
                        <ArrowRight size={12} />
                      </>
                    ) : (
                      "Done"
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
