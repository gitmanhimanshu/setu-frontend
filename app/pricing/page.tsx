import Link from "next/link";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import RolesSection from "@/components/RolesSection";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { PRO_PRICE_LABEL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Pricing",
  description:
    `Start free with Setu (10 emails/day) and send personalized outreach from your own Gmail. Upgrade to Pro (${PRO_PRICE_LABEL} for 30 days) for 100 emails/day.`,
  path: "/pricing",
  keywords: ["Setu pricing", "free AI email automation", "Gmail MCP pricing"],
});

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Everything you need to run daily job outreach and follow-ups from your Gmail.",
    features: [
      "Up to 10 emails per day (resets at UTC midnight)",
      "Send directly from your own Gmail",
      "Full AI job search, crawling & email generation",
      "Resume / JD / portfolio link validation & PDF attach",
      "Duplicate send prevention & open signals",
    ],
    button: "Get started",
    href: "/docs",
    primary: false,
  },
  {
    name: "Pro",
    price: PRO_PRICE_LABEL,
    period: "for 30 days, paid once",
    description: "More than triple your daily outreach capacity for high-volume job hunts. One payment, no automatic renewal.",
    features: [
      "Up to 100 emails per day (10x the Free tier)",
      "Send directly from your own Gmail",
      "Full AI job search, crawling & email generation",
      "Duplicate send prevention & same-thread follow-ups",
      "Paced sending (5s gap) for deliverability",
      "Priority email support",
    ],
    button: "Upgrade to Pro",
    href: "/dashboard#upgrade",
    primary: true,
  },
];

export default function Pricing() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Pricing", path: "/pricing" },
  ]);

  return (
    <main className="mx-auto max-w-6xl px-6 py-20 sm:py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
          Simple, transparent pricing
        </h1>
        <p className="mt-6 text-lg text-[var(--text-secondary)] leading-relaxed">
          Start free with <strong>10 emails per day</strong> from your own Gmail,
          or upgrade to Pro for <strong>100 emails per day</strong>. No hidden fees,
          no payment details needed to start.
        </p>
      </div>

      <div className="mt-20 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative flex flex-col rounded-3xl border p-8 shadow-sm ${
              plan.primary
                ? "border-[var(--accent)] bg-[var(--surface)] ring-1 ring-[var(--accent)]"
                : "border-[var(--border)] bg-[var(--plane)]"
            }`}
          >
            {plan.primary && (
              <div className="absolute -top-3 left-0 right-0 mx-auto w-max rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-white">
                Most popular
              </div>
            )}

            <div className="mb-6">
              <h2 className="text-xl font-semibold">{plan.name}</h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                {plan.description}
              </p>
            </div>

            <div className="mb-8">
              <span className="text-4xl font-bold tracking-tight">{plan.price}</span>
              <span className="text-sm font-medium text-[var(--text-muted)] ml-2">
                /{plan.period}
              </span>
            </div>

            <ul className="mb-8 space-y-4 flex-1">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm">
                  <Check
                    size={18}
                    className="shrink-0 text-[var(--accent)] mt-0.5"
                    strokeWidth={2.5}
                  />
                  <span className="text-[var(--text-secondary)] leading-relaxed">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href={plan.href}
              className={`block w-full rounded-xl py-3 px-4 text-center text-sm font-medium transition-all ${
                plan.primary
                  ? "bg-[var(--accent)] text-white hover:opacity-90 shadow-md shadow-[var(--accent-glow)]"
                  : "bg-[var(--surface-2)] text-[var(--text-primary)] hover:bg-[var(--border)]"
              }`}
            >
              {plan.button}
            </Link>
            {plan.primary && (
              <div className="mt-4 text-xs text-center text-[var(--text-secondary)] space-y-1">
                <p>Sign in with Google, then pay securely with Razorpay.</p>
                <p>Questions: <strong>himanshuyada70@gmail.com</strong></p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-24 max-w-3xl mx-auto text-center">
        <h2 className="text-2xl font-semibold tracking-tight">Frequently asked questions</h2>
        <div className="mt-8 grid sm:grid-cols-2 gap-8 text-left">
          <div>
            <h3 className="font-semibold text-sm">What counts toward my daily limit?</h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
              Only emails successfully handed off to Gmail count toward your 10/day (Free) or 100/day (Pro) quota, resetting every day at UTC midnight. Failed attempts do not consume quota.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-sm">Does Pro renew automatically?</h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
              No. Pro is a single payment for 30 days. When it ends you return to the Free plan, and you can add another 30 days whenever you like. There is nothing to cancel.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-sm">Why are Free (10/day) and Pro (100/day) capped?</h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
              Enforcing 10/day on Free and 100/day on Pro—alongside a 5-second delay between sends—keeps your Gmail sender reputation healthy and prevents spam flags.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-sm">Is my data secure?</h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
              100%. We never read your inbox, and we never see your Google password, and any sign-in tokens are stored encrypted and deleted with your account. You can revoke Setu's access from your Google account settings at any time.
            </p>
          </div>
        </div>
      </div>
          <RolesSection />

    </main>
  );
}
