"use client";

import { useCallback, useState } from "react";
import { BadgeCheck, Loader2, Sparkles } from "lucide-react";
import TestModeNotice from "@/components/TestModeNotice";
import { CONTACT_EMAIL } from "@/lib/site";
import { createOrder, formatMoney, type Stats, verifyPayment } from "@/lib/setu";

const CHECKOUT_SRC = "https://checkout.razorpay.com/v1/checkout.js";

/** How long the payment window stays up in test mode before the notice. */
const TEST_MODE_CLOSE_MS = 2500;

type RazorpaySuccess = {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
};

type RazorpayInstance = {
  open: () => void;
  close: () => void;
  on: (event: "payment.failed", cb: (r: { error?: { description?: string } }) => void) => void;
};

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

/** Loads Razorpay's checkout script once. Resolves false if it cannot load. */
function loadCheckout(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${CHECKOUT_SRC}"]`);
    const script = existing ?? document.createElement("script");
    script.addEventListener("load", () => resolve(true), { once: true });
    script.addEventListener("error", () => resolve(false), { once: true });
    if (!existing) {
      script.src = CHECKOUT_SRC;
      script.async = true;
      document.body.appendChild(script);
    }
  });
}

/**
 * Razorpay's close() only asks its iframe to close, and the iframe ignores that
 * while it is loading or showing an error. Hide whatever is left on the page.
 */
function hideCheckout() {
  const container = document.querySelector<HTMLElement>(".razorpay-container");
  if (!container || getComputedStyle(container).display === "none") return;
  container.style.display = "none";
  document.body.style.removeProperty("overflow");
}

/** Upgrade (or extend) the Pro plan with Razorpay Standard Checkout. */
export default function UpgradeCard({
  stats,
  token,
  onUpgraded,
  onExpired,
}: {
  stats: Stats;
  token: string;
  onUpgraded: () => void;
  onExpired: (message?: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const [testNotice, setTestNotice] = useState(false);
  const closeTestNotice = useCallback(() => setTestNotice(false), []);

  // Hidden until the server says payments are configured.
  if (!stats.payments_enabled) return null;

  const isPro = stats.plan === "pro";
  const price = formatMoney(stats.pro_price_paise ?? 0, stats.pro_currency ?? "INR");
  const days = stats.pro_period_days ?? 30;
  const ends = stats.subscription_ends_at
    ? new Date(stats.subscription_ends_at).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

  async function pay() {
    setError(null);
    setDone(null);
    setBusy(true);
    try {
      const order = await createOrder(token);
      // Razorpay marks test keys in the key id, so live keys turn this off by themselves.
      const testMode = order.key_id.startsWith("rzp_test_");
      if (!(await loadCheckout()) || !window.Razorpay) {
        throw new Error("Could not load the payment window. Check your connection and try again.");
      }

      let closeTimer: number | undefined;
      const checkout = new window.Razorpay({
        key: order.key_id,
        amount: order.amount,
        currency: order.currency,
        name: "Setu",
        description: `Pro plan, ${order.period_days} days`,
        order_id: order.order_id,
        prefill: { email: stats.email, name: stats.name ?? undefined },
        theme: { color: "#4f46e5" },
        handler: async (response: RazorpaySuccess) => {
          try {
            const result = await verifyPayment(token, response);
            setDone(
              result.subscription_ends_at
                ? `You are on Pro until ${new Date(result.subscription_ends_at).toLocaleDateString()}.`
                : "You are on Pro."
            );
            onUpgraded();
          } catch (err) {
            const msg = err instanceof Error ? err.message : "Verification failed.";
            if (msg.includes("expired")) return onExpired("Your session expired. Sign in again.");
            // Money may have moved but the upgrade was not applied: say so plainly.
            setError(
              `${msg} If you were charged, email ${CONTACT_EMAIL} with payment id ${response.razorpay_payment_id} and we will fix it.`
            );
          } finally {
            setBusy(false);
          }
        },
        modal: {
          // Closing the window without paying is not an error.
          ondismiss: () => {
            window.clearTimeout(closeTimer);
            setBusy(false);
            if (testMode) setTestNotice(true);
          },
        },
      });
      checkout.on("payment.failed", (r) => {
        setError(r.error?.description ?? "The payment failed. You have not been charged.");
        setBusy(false);
      });
      checkout.open();
      if (testMode) {
        closeTimer = window.setTimeout(() => {
          checkout.close();
          hideCheckout();
          setBusy(false);
          setTestNotice(true);
        }, TEST_MODE_CLOSE_MS);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not start the payment.";
      if (msg.includes("expired")) return onExpired("Your session expired. Sign in again.");
      setError(msg);
      setBusy(false);
    }
  }

  return (
    <section id="upgrade" className="scroll-mt-24 rounded-xl border border-line bg-surface p-5">
      <div className="flex items-center gap-2">
        {isPro ? (
          <BadgeCheck size={15} className="text-ink-2" aria-hidden="true" />
        ) : (
          <Sparkles size={15} className="text-ink-2" aria-hidden="true" />
        )}
        <h2 className="font-semibold text-sm">{isPro ? "Pro plan" : "Upgrade to Pro"}</h2>
      </div>

      <p className="mt-2 text-xs text-ink-2 leading-relaxed">
        {isPro
          ? `You are on Pro${ends ? ` until ${ends}` : ""}. Add another ${days} days any time; it is added after your current period.`
          : `Send up to ${stats.pro_email_limit ?? 100} emails a day instead of ${stats.free_email_limit ?? 10}. ${price} for ${days} days, paid once. It does not renew automatically.`}
      </p>

      <button
        onClick={pay}
        disabled={busy}
        className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--accent)] text-white text-xs font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {busy ? <Loader2 size={13} className="animate-spin" /> : null}
        {busy ? "Processing…" : isPro ? `Add ${days} days · ${price}` : `Upgrade · ${price}`}
      </button>
      <p className="mt-2 text-[11px] text-ink-3">
        Payments are handled by Razorpay. Setu never sees or stores your card details.
      </p>

      <TestModeNotice open={testNotice} onClose={closeTestNotice} />

      {done && (
        <p role="status" className="mt-3 text-xs" style={{ color: "var(--accent)" }}>
          {done}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-3 text-xs" style={{ color: "var(--critical)" }}>
          {error}
        </p>
      )}
    </section>
  );
}
