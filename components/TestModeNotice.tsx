"use client";

import { useEffect, useRef } from "react";
import { Mail, Phone, X } from "lucide-react";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/site";

const MAIL_SUBJECT = encodeURIComponent("Setu Pro plan");

/** Shown instead of taking a payment while Razorpay runs on test keys. */
export default function TestModeNotice({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  // The native dialog brings the focus trap, Escape and top layer with it.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        // Only a click on the backdrop lands on the dialog element itself.
        if (e.target === e.currentTarget) onClose();
      }}
      aria-labelledby="test-mode-title"
      className="m-auto w-[calc(100%-2rem)] max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl border border-line bg-surface p-0 text-ink shadow-[var(--shadow-lg)] backdrop:bg-black/60"
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h2 id="test-mode-title" className="text-lg font-semibold tracking-tight">
            Payments are in test mode
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-2 -mt-2 grid h-11 w-11 shrink-0 place-items-center rounded-lg text-ink-2 transition-colors hover:bg-[var(--surface-2)]"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-ink-2">
          Online payment is not live yet, so you have not been charged. To get
          the Pro plan, call or email us.
        </p>

        <div className="mt-5 grid gap-3">
          <a
            href={`tel:+91${CONTACT_PHONE}`}
            className="flex min-h-14 items-center gap-3 rounded-xl border border-line px-4 py-3 transition-colors hover:bg-[var(--surface-2)]"
          >
            <Phone size={18} className="shrink-0 text-ink-2" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block text-xs text-ink-2">Call</span>
              <span className="block text-[13px] sm:text-sm font-semibold text-ink">+91 {CONTACT_PHONE}</span>
            </span>
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${MAIL_SUBJECT}`}
            className="flex min-h-14 items-center gap-3 rounded-xl border border-line px-4 py-3 transition-colors hover:bg-[var(--surface-2)]"
          >
            <Mail size={18} className="shrink-0 text-ink-2" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block text-xs text-ink-2">Email</span>
              <span className="block text-[13px] sm:text-sm font-semibold text-ink [overflow-wrap:anywhere]">{CONTACT_EMAIL}</span>
            </span>
          </a>
        </div>
      </div>
    </dialog>
  );
}
