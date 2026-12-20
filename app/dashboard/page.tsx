"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Code,
  Eye,
  EyeOff,
  ExternalLink,
  FileText,
  Loader2,
  LogOut,
  Mail,
  Pencil,
  Plus,
  RefreshCw,
  Sparkles,
  Star,
  Trash2,
  User,
  X,
} from "lucide-react";
import Logo from "@/components/Logo";
import { HeroFigure, Meter, StatTile, StatusPill } from "@/components/StatTile";
import { CopyButton } from "@/components/CodeWindow";
import { MCP_URL } from "@/lib/site";
import {
  type CompanyOpenStat,
  deleteLink,
  fetchCompanyOpens,
  fetchSends,
  fetchStats,
  formatOpenCount,
  formatWhen,
  saveLink,
  setDefaultLink,
  updateProfile,
  updateProfileMetadata,
  type SavedLink,
  type Send,
  type Stats,
} from "@/lib/setu";
import { requestAccessToken } from "@/lib/google";
import FilesCard from "@/components/FilesCard";
import DeleteAccountCard from "@/components/DeleteAccountCard";
import UpgradeCard from "@/components/UpgradeCard";

const TOKEN_KEY = "setu_token";

export default function Dashboard() {
  const [token, setToken] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    setToken(sessionStorage.getItem(TOKEN_KEY));
    setChecked(true);
  }, []);

  if (!checked) return null;

  return token ? (
    <Panel
      token={token}
      onSignOut={(message) => {
        sessionStorage.removeItem(TOKEN_KEY);
        setNotice(message ?? null);
        setToken(null);
      }}
    />
  ) : (
    <Connect
      notice={notice}
      onSignedIn={(t) => {
        sessionStorage.setItem(TOKEN_KEY, t);
        setNotice(null);
        setToken(t);
      }}
    />
  );
}

function Connect({
  notice,
  onSignedIn,
}: {
  notice: string | null;
  onSignedIn: (token: string) => void;
}) {
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function signIn() {
    setBusy(true);
    setError(null);
    try {
      onSignedIn(await requestAccessToken());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-[80vh] grid place-items-center px-6 py-16">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-line bg-surface p-8 sm:p-10 text-center shadow-[var(--shadow-sm)]">
          <div
            className="mx-auto w-fit rounded-2xl p-4 grid place-items-center"
            style={{ background: "var(--accent-glow)" }}
          >
            <Logo size={40} />
          </div>
          <h1 className="mt-5 text-2xl font-semibold tracking-tight">Your dashboard</h1>
          <p className="mt-2 text-sm text-ink-2 leading-relaxed">
            Applications, resume opens, quota, and your saved links in one place.
            Sign in with the same Google account you connected in your assistant.
          </p>

          {notice && (
            <p className="mt-5 rounded-lg border border-line bg-[var(--surface-2)] px-4 py-3 text-sm text-ink-2">
              {notice}
            </p>
          )}

          <button
            onClick={signIn}
            disabled={busy}
            className="mt-6 w-full inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border border-line bg-[var(--plane)] font-medium text-sm hover:border-[var(--border-strong)] hover:bg-[var(--surface-2)] transition-all disabled:opacity-50"
          >
            <GoogleMark />
            {busy ? "Waiting for Google..." : "Sign in with Google"}
          </button>

          {error && (
            <p role="alert" className="mt-4 text-sm" style={{ color: "var(--critical)" }}>
              x {error}
            </p>
          )}
        </div>

        <p className="mt-5 text-center text-xs text-ink-3 leading-relaxed px-4">
          The dashboard can manage saved links, but it still cannot send email.
          It never asks Google for the Gmail send permission.
        </p>
      </div>
    </main>
  );
}

function Panel({
  token,
  onSignOut,
}: {
  token: string;
  onSignOut: (message?: string) => void;
}) {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      setStats(await fetchStats(token));
    } catch (err) {
      const message = err instanceof Error ? err.message : "Could not load stats.";
      if (message.includes("expired")) return onSignOut("Your session expired. Sign in again.");
      setError(message);
    }
  }, [token, onSignOut]);

  useEffect(() => {
    load();
  }, [load]);

  // Arriving from /pricing#upgrade: the card only exists once stats have loaded.
  useEffect(() => {
    if (stats && window.location.hash === "#upgrade") {
      document.getElementById("upgrade")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [stats]);

  if (error) {
    return (
      <main className="min-h-[60vh] grid place-items-center px-6">
        <div className="text-center">
          <p role="alert" className="text-sm" style={{ color: "var(--critical)" }}>
            x {error}
          </p>
          <button
            onClick={load}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-line bg-surface text-sm font-medium hover:border-[var(--border-strong)] transition-colors"
          >
            <RefreshCw size={14} />
            Try again
          </button>
        </div>
      </main>
    );
  }

  if (!stats) {
    return (
      <main className="min-h-[60vh] grid place-items-center px-6">
        <p className="text-sm text-ink-2">Loading your dashboard...</p>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Dashboard</h1>
        <div className="flex flex-wrap gap-2">
          {stats.payments_enabled && stats.plan !== "pro" && (
            <a
              href="#upgrade"
              className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <Sparkles size={14} />
              Upgrade
            </a>
          )}
          <button
            onClick={load}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-line bg-surface text-sm font-medium hover:border-[var(--border-strong)] transition-colors"
          >
            <RefreshCw size={14} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <button
            onClick={() => onSignOut()}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-line bg-surface text-sm font-medium hover:border-[var(--border-strong)] transition-colors"
          >
            <LogOut size={14} />
            <span className="hidden sm:inline">Sign out</span>
          </button>
        </div>
      </div>

      <div className="mt-8 grid lg:grid-cols-[1fr_340px] gap-8 lg:gap-10 items-start">
        <div className="min-w-0">
          {stats.total_sent === 0 ? (
            <EmptyState />
          ) : (
            <>
              <HeroFigure
                label="Applications sent"
                value={(stats.total_sent ?? 0).toLocaleString()}
                note={`${(stats.companies ?? 0).toLocaleString()} ${(stats.companies ?? 0) === 1 ? "company" : "companies"} reached`}
              />

              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                <Meter
                  label={stats.plan === "pro" ? "Today's Pro quota" : "Today's Free quota"}
                  used={stats.sent_last_24h ?? 0}
                  total={stats.daily_limit ?? (stats.plan === "pro" ? 80 : 25)}
                />
                <div className="grid grid-cols-2 gap-4">
                  <StatTile
                    label="Resume opens"
                    value={(stats.total_opens ?? 0).toLocaleString()}
                    note={`${(stats.opened_sends ?? 0).toLocaleString()} ${(stats.opened_sends ?? 0) === 1 ? "send" : "sends"} opened`}
                  />
                  <StatTile
                    label={stats.plan === "pro" ? "Pro left" : "Free left"}
                    value={`${
                      stats.remaining_today ??
                      stats.free_remaining ??
                      Math.max(
                        0,
                        (stats.daily_limit ?? (stats.plan === "pro" ? 80 : 25)) -
                          (stats.sent_last_24h ?? 0)
                      )
                    }`}
                    note={
                      stats.plan === "pro" && stats.subscription_ends_at
                        ? `of ${stats.daily_limit ?? 100}/day · renews ${new Date(stats.subscription_ends_at).toLocaleDateString(undefined, { month: "short", day: "numeric" })}`
                        : `of ${stats.daily_limit ?? (stats.plan === "pro" ? 80 : 25)} today`
                    }
                  />
                </div>
              </div>

              <CompanyOpens stats={stats} token={token} />
              <RecentSends stats={stats} token={token} />
            </>
          )}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 min-w-0">
          <AccountCard stats={stats} token={token} onSaved={load} />
          <UpgradeCard stats={stats} token={token} onUpgraded={load} onExpired={onSignOut} />
          <ProfileCard stats={stats} token={token} onSaved={load} />
          <LinksCard stats={stats} token={token} onSaved={load} />
          <FilesCard token={token} onExpired={onSignOut} />
          <DeleteAccountCard token={token} email={stats.email} onDeleted={onSignOut} />
        </aside>
      </div>
    </main>
  );
}

function AccountCard({
  stats,
  token,
  onSaved,
}: {
  stats: Stats;
  token: string;
  onSaved: () => void;
}) {
  const initial = (stats.name ?? stats.email ?? "?").trim().charAt(0).toUpperCase();
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successNote, setSuccessNote] = useState<string | null>(null);

  const [city, setCity] = useState(stats.metadata?.city ?? "");
  const [expectedCtc, setExpectedCtc] = useState(stats.metadata?.expected_ctc ?? "");
  const [currentCtc, setCurrentCtc] = useState(stats.metadata?.current_ctc ?? "");
  const [noticePeriod, setNoticePeriod] = useState(stats.metadata?.notice_period ?? "");
  const [experience, setExperience] = useState(stats.metadata?.experience ?? "");
  const [customFields, setCustomFields] = useState<Array<{ key: string; value: string }>>([]);

  const standardKeys = new Set(["city", "expected_ctc", "current_ctc", "notice_period", "experience"]);

  function startEditing() {
    setCity(stats.metadata?.city ?? "");
    setExpectedCtc(stats.metadata?.expected_ctc ?? "");
    setCurrentCtc(stats.metadata?.current_ctc ?? "");
    setNoticePeriod(stats.metadata?.notice_period ?? "");
    setExperience(stats.metadata?.experience ?? "");

    const extras = Object.entries(stats.metadata || {})
      .filter(([k]) => !standardKeys.has(k))
      .map(([key, value]) => ({ key, value: String(value ?? "") }));
    setCustomFields(extras);
    setError(null);
    setSuccessNote(null);
    setEditing(true);
  }

  function addCustomField() {
    setCustomFields((prev) => [...prev, { key: "", value: "" }]);
  }

  function removeCustomField(idx: number) {
    setCustomFields((prev) => prev.filter((_, i) => i !== idx));
  }

  function updateCustomField(idx: number, field: "key" | "value", val: string) {
    setCustomFields((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [field]: val };
      return next;
    });
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setSuccessNote(null);

    const payload: Record<string, string> = {};
    if (city.trim()) payload.city = city.trim();
    if (expectedCtc.trim()) payload.expected_ctc = expectedCtc.trim();
    if (currentCtc.trim()) payload.current_ctc = currentCtc.trim();
    if (noticePeriod.trim()) payload.notice_period = noticePeriod.trim();
    if (experience.trim()) payload.experience = experience.trim();

    for (const item of customFields) {
      const k = item.key.trim().toLowerCase().replace(/\s+/g, "_");
      if (k && item.value.trim()) {
        payload[k] = item.value.trim();
      }
    }

    try {
      await updateProfileMetadata(token, payload);
      setSuccessNote("Profile info updated successfully.");
      setEditing(false);
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update profile info.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="rounded-xl border border-line bg-surface p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="shrink-0 grid place-items-center w-11 h-11 rounded-full text-lg font-semibold text-white"
            style={{ background: "var(--accent)" }}
            aria-hidden="true"
          >
            {initial}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-sm truncate text-[var(--text-primary)]">{stats.name ?? stats.email}</p>
            <p className="text-xs text-[var(--text-muted)] truncate flex items-center gap-1.5">
              <Mail size={11} className="shrink-0" />
              {stats.email}
            </p>
          </div>
        </div>
        {!editing && (
          <button
            onClick={startEditing}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-2)] border border-[var(--border)] transition-colors shrink-0"
            title="Edit profile info"
          >
            <Pencil size={11} />
            Edit info
          </button>
        )}
      </div>

      {successNote && (
        <p className="mt-3 text-xs leading-relaxed text-[var(--good-text)]">
          ✓ {successNote}
        </p>
      )}

      {!editing ? (
        <dl className="mt-4 space-y-2.5 text-sm">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-[var(--text-secondary)]">Role</dt>
            <dd className="font-medium text-[var(--text-primary)]">{stats.role_label ?? "Not set yet"}</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-[var(--text-secondary)]">Plan</dt>
            <dd className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
              {stats.plan === "pro" ? (
                <>
                  <Sparkles size={13} style={{ color: "var(--accent)" }} aria-hidden="true" />
                  Pro
                </>
              ) : (
                <>
                  <BadgeCheck size={13} className="text-[var(--text-muted)]" aria-hidden="true" />
                  Free
                </>
              )}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-[var(--text-secondary)]">Default resume / link</dt>
            <dd className="font-medium text-[var(--text-primary)] truncate max-w-[170px]">
              {stats.link ? (
                <a
                  href={stats.link}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[var(--accent)] hover:underline inline-flex items-center gap-1 text-xs font-semibold"
                >
                  {stats.default_link_name || "View Resume"}
                  <ExternalLink size={11} />
                </a>
              ) : (
                stats.default_link_name ?? "None"
              )}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-[var(--text-secondary)]">Daily limit</dt>
            <dd className="font-medium text-[var(--text-primary)] tabular">
              {stats.daily_limit ?? (stats.plan === "pro" ? 80 : 25)} / day
            </dd>
          </div>

          {stats.metadata && Object.keys(stats.metadata).length > 0 ? (
            <div className="pt-2.5 mt-2.5 border-t border-[var(--border)] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Profile Details
                </span>
              </div>
              {stats.metadata.city && (
                <div className="flex items-center justify-between gap-3 text-xs">
                  <dt className="text-[var(--text-secondary)]">City</dt>
                  <dd className="font-medium text-[var(--text-primary)]">{String(stats.metadata.city)}</dd>
                </div>
              )}
              {stats.metadata.expected_ctc && (
                <div className="flex items-center justify-between gap-3 text-xs">
                  <dt className="text-[var(--text-secondary)]">Expected CTC</dt>
                  <dd className="font-medium text-[var(--text-primary)]">{String(stats.metadata.expected_ctc)}</dd>
                </div>
              )}
              {stats.metadata.current_ctc && (
                <div className="flex items-center justify-between gap-3 text-xs">
                  <dt className="text-[var(--text-secondary)]">Current CTC</dt>
                  <dd className="font-medium text-[var(--text-primary)]">{String(stats.metadata.current_ctc)}</dd>
                </div>
              )}
              {stats.metadata.notice_period && (
                <div className="flex items-center justify-between gap-3 text-xs">
                  <dt className="text-[var(--text-secondary)]">Notice Period</dt>
                  <dd className="font-medium text-[var(--text-primary)]">{String(stats.metadata.notice_period)}</dd>
                </div>
              )}
              {stats.metadata.experience && (
                <div className="flex items-center justify-between gap-3 text-xs">
                  <dt className="text-[var(--text-secondary)]">Experience</dt>
                  <dd className="font-medium text-[var(--text-primary)]">{String(stats.metadata.experience)}</dd>
                </div>
              )}
              {Object.entries(stats.metadata)
                .filter(([k]) => !["city", "expected_ctc", "current_ctc", "notice_period", "experience"].includes(k))
                .slice(0, 6)
                .map(([key, val]) => (
                  <div key={key} className="flex items-center justify-between gap-3 text-xs">
                    <dt className="text-[var(--text-secondary)] capitalize">{key.replace(/_/g, " ")}</dt>
                    <dd className="font-medium text-[var(--text-primary)] truncate max-w-[150px]">{String(val)}</dd>
                  </div>
                ))}
            </div>
          ) : (
            <div className="pt-2.5 mt-2.5 border-t border-[var(--border)]">
              <button
                onClick={startEditing}
                className="w-full inline-flex items-center justify-center gap-1.5 py-1 text-xs font-medium text-[var(--accent)] hover:underline"
              >
                <Plus size={12} />
                Add profile info (city, expected CTC...)
              </button>
            </div>
          )}
        </dl>
      ) : (
        <form onSubmit={handleSave} className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5 space-y-3">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2">
            <h3 className="font-semibold text-xs text-[var(--text-primary)]">Edit Profile Info</h3>
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="text-[var(--text-muted)] hover:text-[var(--text-primary)] p-0.5 rounded transition-colors"
            >
              <X size={13} />
            </button>
          </div>

          <div className="space-y-2.5 text-xs">
            <label className="block">
              <span className="text-[var(--text-secondary)] font-medium">City / Location</span>
              <input
                type="text"
                placeholder="e.g. Bengaluru, India or Remote"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                disabled={busy}
                className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] px-2.5 py-1.5 text-xs outline-none focus:border-[var(--accent)]"
              />
            </label>

            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="text-[var(--text-secondary)] font-medium">Expected CTC</span>
                <input
                  type="text"
                  placeholder="e.g. 25 LPA"
                  value={expectedCtc}
                  onChange={(e) => setExpectedCtc(e.target.value)}
                  disabled={busy}
                  className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] px-2.5 py-1.5 text-xs outline-none focus:border-[var(--accent)]"
                />
              </label>

              <label className="block">
                <span className="text-[var(--text-secondary)] font-medium">Current CTC</span>
                <input
                  type="text"
                  placeholder="e.g. 18 LPA"
                  value={currentCtc}
                  onChange={(e) => setCurrentCtc(e.target.value)}
                  disabled={busy}
                  className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] px-2.5 py-1.5 text-xs outline-none focus:border-[var(--accent)]"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="text-[var(--text-secondary)] font-medium">Notice Period</span>
                <input
                  type="text"
                  placeholder="e.g. Immediate / 30 days"
                  value={noticePeriod}
                  onChange={(e) => setNoticePeriod(e.target.value)}
                  disabled={busy}
                  className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] px-2.5 py-1.5 text-xs outline-none focus:border-[var(--accent)]"
                />
              </label>

              <label className="block">
                <span className="text-[var(--text-secondary)] font-medium">Experience</span>
                <input
                  type="text"
                  placeholder="e.g. 4 years"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  disabled={busy}
                  className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] px-2.5 py-1.5 text-xs outline-none focus:border-[var(--accent)]"
                />
              </label>
            </div>

            {customFields.length > 0 && (
              <div className="pt-2 border-t border-[var(--border)] space-y-2">
                <span className="text-[10px] uppercase font-semibold text-[var(--text-muted)]">
                  Custom Information
                </span>
                {customFields.map((cf, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <input
                      type="text"
                      placeholder="Field name"
                      value={cf.key}
                      onChange={(e) => updateCustomField(idx, "key", e.target.value)}
                      disabled={busy}
                      className="w-1/2 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] px-2 py-1 text-xs outline-none focus:border-[var(--accent)]"
                    />
                    <input
                      type="text"
                      placeholder="Value"
                      value={cf.value}
                      onChange={(e) => updateCustomField(idx, "value", e.target.value)}
                      disabled={busy}
                      className="w-1/2 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] px-2 py-1 text-xs outline-none focus:border-[var(--accent)]"
                    />
                    <button
                      type="button"
                      onClick={() => removeCustomField(idx)}
                      className="text-[var(--text-muted)] hover:text-[var(--critical)] p-1 rounded transition-colors"
                      title="Remove field"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={addCustomField}
              disabled={busy}
              className="inline-flex items-center gap-1 text-[11px] text-[var(--accent)] hover:underline pt-1"
            >
              <Plus size={11} />
              Add custom field
            </button>
          </div>

          {error && (
            <p role="alert" className="text-xs text-[var(--critical)] leading-relaxed">
              ✕ {error}
            </p>
          )}

          <div className="mt-3 flex items-center gap-2 pt-2 border-t border-[var(--border)]">
            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--text-primary)] text-[var(--plane)] text-xs font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {busy ? "Saving..." : "Save details"}
            </button>
            <button
              type="button"
              onClick={() => setEditing(false)}
              disabled={busy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] text-xs font-medium hover:border-[var(--border-strong)] transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </section>
  );
}

function LinkedinIcon({ size = 13, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
    </svg>
  );
}

function GithubIcon({ size = 13, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
      <path d="M9 18c-4.51 2-5-2-7-2"/>
    </svg>
  );
}

function ProfileCard({
  stats,
  token,
  onSaved,
}: {
  stats: Stats;
  token: string;
  onSaved: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [linkedin, setLinkedin] = useState(stats.linkedin_url ?? "");
  const [github, setGithub] = useState(stats.github_url ?? "");
  const [reason, setReason] = useState(stats.reason_for_job_change ?? "");
  const [extraJson, setExtraJson] = useState(
    stats.extra_data && Object.keys(stats.extra_data).length > 0
      ? JSON.stringify(stats.extra_data, null, 2)
      : ""
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedNote, setSavedNote] = useState<string | null>(null);

  useEffect(() => {
    if (!editing) {
      setLinkedin(stats.linkedin_url ?? "");
      setGithub(stats.github_url ?? "");
      setReason(stats.reason_for_job_change ?? "");
      setExtraJson(
        stats.extra_data && Object.keys(stats.extra_data).length > 0
          ? JSON.stringify(stats.extra_data, null, 2)
          : ""
      );
    }
  }, [stats, editing]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setSavedNote(null);

    let parsedExtra: Record<string, any> | null = null;
    if (extraJson.trim()) {
      try {
        parsedExtra = JSON.parse(extraJson.trim());
        if (typeof parsedExtra !== "object" || parsedExtra === null || Array.isArray(parsedExtra)) {
          throw new Error('Custom data must be a valid JSON object (e.g. {"skills": ["Python"]})');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Invalid JSON format.");
        setBusy(false);
        return;
      }
    }

    try {
      await updateProfile(token, {
        linkedin_url: linkedin.trim() || null,
        github_url: github.trim() || null,
        reason_for_job_change: reason.trim() || null,
        extra_data: parsedExtra,
      });
      setEditing(false);
      setSavedNote("Profile details saved! Your assistant will use these for outreach.");
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save profile details.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="rounded-xl border border-line bg-surface p-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <User size={15} className="text-ink-2" aria-hidden="true" />
          <h2 className="font-semibold text-sm">Candidate Profile</h2>
        </div>
        {!editing ? (
          <button
            onClick={() => {
              setError(null);
              setSavedNote(null);
              setEditing(true);
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium text-ink-2 hover:text-ink hover:bg-[var(--surface-2)] transition-colors"
          >
            <Pencil size={11} />
            Edit
          </button>
        ) : (
          <button
            onClick={() => setEditing(false)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs text-ink-3 hover:text-ink hover:bg-[var(--surface-2)] transition-colors"
          >
            <X size={12} />
            Cancel
          </button>
        )}
      </div>

      <p className="mt-2 text-xs text-ink-3 leading-relaxed">
        Personal details used by AI agents to personalize pitches and convey career intent.
      </p>

      {savedNote && (
        <p className="mt-3 text-xs leading-relaxed" style={{ color: "var(--good-text, var(--accent))" }}>
          {savedNote}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-3 text-xs leading-relaxed" style={{ color: "var(--critical)" }}>
          x {error}
        </p>
      )}

      {editing ? (
        <form onSubmit={submit} className="mt-4 rounded-xl border border-line bg-[var(--plane)] p-3.5 space-y-3">
          <label className="block">
            <span className="text-xs font-medium text-ink-2 flex items-center gap-1.5">
              <LinkedinIcon size={12} className="text-[#0a66c2]" />
              LinkedIn URL
            </span>
            <input
              type="url"
              placeholder="https://linkedin.com/in/username"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              disabled={busy}
              className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-xs outline-none focus:border-[var(--accent)] disabled:opacity-50"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-ink-2 flex items-center gap-1.5">
              <GithubIcon size={12} className="text-ink-2" />
              GitHub URL
            </span>
            <input
              type="url"
              placeholder="https://github.com/username"
              value={github}
              onChange={(e) => setGithub(e.target.value)}
              disabled={busy}
              className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-xs outline-none focus:border-[var(--accent)] disabled:opacity-50"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-ink-2 flex items-center gap-1.5">
              <Briefcase size={12} className="text-ink-2" />
              Reason for Job Change
            </span>
            <textarea
              rows={2}
              placeholder="e.g. Seeking high-ownership engineering roles in early-stage products..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              disabled={busy}
              className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-xs outline-none focus:border-[var(--accent)] disabled:opacity-50 resize-y"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-ink-2 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Code size={12} className="text-ink-2" />
                Extra Metadata (JSON)
              </span>
              <span className="text-[10px] text-ink-3">Optional</span>
            </span>
            <textarea
              rows={3}
              placeholder={'{\n  "skills": ["TypeScript", "Python"],\n  "target_roles": ["Fullstack"]\n}'}
              value={extraJson}
              onChange={(e) => setExtraJson(e.target.value)}
              disabled={busy}
              className="mt-1 w-full font-mono rounded-lg border border-line bg-white px-3 py-2 text-[11px] outline-none focus:border-[var(--accent)] disabled:opacity-50"
            />
          </label>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setEditing(false)}
              disabled={busy}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-ink-2 hover:bg-[var(--surface-2)] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[var(--accent)] text-white text-xs font-medium hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-50"
            >
              {busy ? "Saving..." : "Save details"}
            </button>
          </div>
        </form>
      ) : (
        <dl className="mt-4 space-y-3 text-xs">
          <div className="flex items-start justify-between gap-2 border-b border-line pb-2.5">
            <dt className="text-ink-3 flex items-center gap-1.5">
              <LinkedinIcon size={13} className="text-[#0a66c2] shrink-0" />
              LinkedIn
            </dt>
            <dd className="text-right font-medium max-w-[190px] truncate">
              {stats.linkedin_url ? (
                <a
                  href={stats.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent)] hover:underline inline-flex items-center gap-1 truncate"
                >
                  <span className="truncate">{stats.linkedin_url.replace(/^https?:\/\/(www\.)?/, "")}</span>
                  <ExternalLink size={10} className="shrink-0" />
                </a>
              ) : (
                <span className="text-ink-3">Not set</span>
              )}
            </dd>
          </div>

          <div className="flex items-start justify-between gap-2 border-b border-line pb-2.5">
            <dt className="text-ink-3 flex items-center gap-1.5">
              <GithubIcon size={13} className="text-ink-2 shrink-0" />
              GitHub
            </dt>
            <dd className="text-right font-medium max-w-[190px] truncate">
              {stats.github_url ? (
                <a
                  href={stats.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent)] hover:underline inline-flex items-center gap-1 truncate"
                >
                  <span className="truncate">{stats.github_url.replace(/^https?:\/\/(www\.)?/, "")}</span>
                  <ExternalLink size={10} className="shrink-0" />
                </a>
              ) : (
                <span className="text-ink-3">Not set</span>
              )}
            </dd>
          </div>

          <div className="border-b border-line pb-2.5">
            <dt className="text-ink-3 flex items-center gap-1.5 mb-1">
              <Briefcase size={13} className="text-ink-2 shrink-0" />
              Reason for job change
            </dt>
            <dd className="font-normal text-ink-2 italic bg-[var(--surface-2)] rounded-md px-2.5 py-1.5 leading-relaxed text-[11px]">
              {stats.reason_for_job_change ? `"${stats.reason_for_job_change}"` : <span className="not-italic text-ink-3">Not specified yet</span>}
            </dd>
          </div>

          <div>
            <dt className="text-ink-3 flex items-center gap-1.5 mb-1">
              <Code size={13} className="text-ink-2 shrink-0" />
              Custom metadata
            </dt>
            <dd>
              {stats.extra_data && Object.keys(stats.extra_data).length > 0 ? (
                <pre className="font-mono text-[10px] bg-[var(--surface-2)] p-2 rounded-md overflow-x-auto max-h-28 text-ink-2 leading-tight">
                  {JSON.stringify(stats.extra_data, null, 2)}
                </pre>
              ) : (
                <span className="text-ink-3 text-[11px]">None</span>
              )}
            </dd>
          </div>
        </dl>
      )}
    </section>
  );
}

function LinksCard({
  stats,
  token,
  onSaved,
}: {
  stats: Stats;
  token: string;
  onSaved: () => void;
}) {
  const label = stats.link_label ?? "Resume";
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const [value, setValue] = useState("");
  const [makeDefault, setMakeDefault] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [savedNote, setSavedNote] = useState<string | null>(null);

  const rawLinks = stats.links ?? [];
  const links: SavedLink[] =
    rawLinks.length > 0
      ? rawLinks
      : stats.link
        ? [
            {
              name: stats.default_link_name || "default",
              url: stats.link,
              updated_at: new Date().toISOString(),
              is_default: true,
            },
          ]
        : [];

  function startEditing(link?: SavedLink) {
    setName(link?.name ?? "");
    setValue(link?.url ?? "");
    setMakeDefault(link?.is_default ?? links.length === 0);
    setError(null);
    setSavedNote(null);
    setEditing(true);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy("save");
    setError(null);
    try {
      await saveLink(token, value.trim(), name.trim() || "default", makeDefault);
      setEditing(false);
      setSavedNote("Saved. Future sends can use this link.");
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save the link.");
    } finally {
      setBusy(null);
    }
  }

  async function makePrimary(link: SavedLink) {
    setBusy(`default:${link.name}`);
    setError(null);
    try {
      await setDefaultLink(token, link.name);
      setSavedNote(`${link.name} is now the default link.`);
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not set the default link.");
    } finally {
      setBusy(null);
    }
  }

  async function remove(link: SavedLink) {
    setBusy(`delete:${link.name}`);
    setError(null);
    try {
      await deleteLink(token, link.name);
      setSavedNote(`${link.name} deleted.`);
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete the link.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <section className="rounded-xl border border-line bg-surface p-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <FileText size={15} className="text-[var(--text-secondary)]" aria-hidden="true" />
          <h2 className="font-semibold text-sm text-[var(--text-primary)]">{label} links</h2>
        </div>
        {!editing && (
          <button
            onClick={() => startEditing()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-2)] border border-[var(--border)] transition-colors"
          >
            <Plus size={11} />
            Add link
          </button>
        )}
      </div>

      <p className="mt-2 text-xs text-[var(--text-secondary)] leading-relaxed">
        Save multiple versions and choose which one rides along by default. Every
        attached link is wrapped for open tracking.
      </p>

      {savedNote && (
        <p className="mt-3 text-xs leading-relaxed text-[var(--good-text)]">
          ✓ {savedNote}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-3 text-xs leading-relaxed text-[var(--critical)]">
          ✕ {error}
        </p>
      )}

      {editing && (
        <form onSubmit={submit} className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5">
          <div className="grid gap-3">
            <label className="block">
              <span className="text-xs font-medium text-[var(--text-secondary)]">Name</span>
              <input
                type="text"
                required
                autoFocus
                placeholder="default, sde, design..."
                value={name}
                onChange={(e) => setName(e.target.value.toLowerCase())}
                disabled={busy !== null}
                className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] px-3 py-2 text-xs outline-none focus:border-[var(--accent)] disabled:opacity-50"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[var(--text-secondary)]">URL (Google Drive / hosted link)</span>
              <input
                type="url"
                required
                placeholder="https://drive.google.com/file/d/..."
                value={value}
                onChange={(e) => setValue(e.target.value)}
                disabled={busy !== null}
                className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] px-3 py-2 text-xs outline-none focus:border-[var(--accent)] disabled:opacity-50"
              />
            </label>
            <label className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={makeDefault}
                onChange={(e) => setMakeDefault(e.target.checked)}
                disabled={busy !== null}
              />
              Make this the default attached link
            </label>
          </div>
          <div className="mt-3.5 flex items-center gap-2">
            <button
              type="submit"
              disabled={busy !== null}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--text-primary)] text-[var(--plane)] text-xs font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {busy === "save" ? "Checking link..." : "Save link"}
            </button>
            <button
              type="button"
              onClick={() => setEditing(false)}
              disabled={busy !== null}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] text-xs font-medium hover:border-[var(--border-strong)] transition-colors disabled:opacity-50"
            >
              <X size={11} />
              Cancel
            </button>
          </div>
        </form>
      )}

      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.name} className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-semibold text-sm text-[var(--text-primary)]">{link.name}</p>
                  {link.is_default && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface)] border border-[var(--border)] px-2 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]">
                      <Star size={10} className="text-amber-500 fill-amber-500" />
                      default
                    </span>
                  )}
                </div>

                <div className="mt-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                      {label} URL
                    </span>
                    <CopyButton value={link.url} />
                  </div>
                  <code className="block text-xs font-mono font-medium text-[var(--text-primary)] break-all select-all">
                    {link.url}
                  </code>
                </div>

                <p className="mt-1.5 text-[11px] text-[var(--text-muted)]">
                  Updated {formatWhen(link.updated_at)}
                </p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <a
                href={link.url}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] text-xs font-medium hover:bg-[var(--surface-2)] transition-colors"
              >
                <ExternalLink size={12} />
                Open
              </a>
              {!link.is_default && (
                <button
                  onClick={() => makePrimary(link)}
                  disabled={busy !== null}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] text-xs font-medium hover:bg-[var(--surface-2)] transition-colors disabled:opacity-50"
                >
                  {busy === `default:${link.name}` ? "Saving..." : "Make default"}
                </button>
              )}
              <button
                onClick={() => startEditing(link)}
                disabled={busy !== null}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] text-xs font-medium hover:bg-[var(--surface-2)] transition-colors disabled:opacity-50"
              >
                <Pencil size={11} />
                Edit
              </button>
              <button
                onClick={() => remove(link)}
                disabled={busy !== null}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--critical)] text-xs font-medium hover:bg-[var(--surface-2)] transition-colors disabled:opacity-50"
              >
                <Trash2 size={11} />
                {busy === `delete:${link.name}` ? "Deleting..." : "Delete"}
              </button>
            </div>
          </li>
        ))}
      </ul>

      {!editing && links.length === 0 && (
        <div className="mt-3 rounded-lg border border-dashed border-[var(--border)] p-4 text-center">
          <p className="text-xs text-[var(--text-secondary)]">
            No {label.toLowerCase()} link saved yet.
          </p>
          <button
            onClick={() => startEditing()}
            className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent)] text-white text-xs font-medium hover:opacity-90 transition-opacity"
          >
            <Plus size={12} />
            Add {label} link
          </button>
        </div>
      )}
    </section>
  );
}

function RecentSends({ stats, token }: { stats: Stats; token: string }) {
  const [items, setItems] = useState<Send[]>(stats.recent ?? []);
  const [page, setPage] = useState(stats.recent_page ?? 1);
  const [total, setTotal] = useState(stats.recent_total ?? stats.total_sent ?? (stats.recent?.length ?? 0));
  const [loading, setLoading] = useState(false);
  const [sort, setSort] = useState<"recent" | "opened">("recent");

  useEffect(() => {
    setItems(stats.recent ?? []);
    setPage(stats.recent_page ?? 1);
    setTotal(stats.recent_total ?? stats.total_sent ?? (stats.recent?.length ?? 0));
  }, [stats.recent, stats.recent_page, stats.recent_total, stats.total_sent]);

  const recent = items;
  if (recent.length === 0 && total === 0) return null;

  const seenCount = recent.filter((s) => (s.open_count || 0) > 0).length;
  const unseenCount = Math.max(0, recent.length - seenCount);
  const pageOpens = recent.reduce((sum, s) => sum + (s.open_count || 0), 0);

  const limit = 20;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  async function handleSort(newSort: "recent" | "opened") {
    if (loading) return;
    setSort(newSort);
    setLoading(true);
    try {
      const res = await fetchSends(token, 1, limit, newSort);
      setItems(res.items);
      setTotal(res.total);
      setPage(1);
    } catch (err) {
      console.error("Failed to load sends", err);
    } finally {
      setLoading(false);
    }
  }

  async function goToPage(p: number) {
    if (p < 1 || p > totalPages || p === page || loading) return;
    setLoading(true);
    try {
      const res = await fetchSends(token, p, limit, sort);
      setItems(res.items);
      setTotal(res.total);
      setPage(res.page);
    } catch (err) {
      console.error("Failed to load sends page", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mt-10">
      {/* Tracking highlight banner */}
      <div className="relative overflow-hidden rounded-2xl border border-[var(--accent)]/20 bg-gradient-to-br from-[var(--accent-glow)] via-[var(--surface)] to-[var(--surface)] p-5 sm:p-6">
        <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-[var(--accent)]/5 blur-2xl pointer-events-none" aria-hidden="true" />
        <div className="relative flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="grid place-items-center w-10 h-10 rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
              <Eye size={20} strokeWidth={2} />
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-semibold tracking-tight">Email Open Tracking</h2>
              <p className="text-sm text-[var(--text-secondary)]">
                See when recruiters open your resume link — in real time.
              </p>
            </div>
          </div>
          <div className="sm:ml-auto flex items-center gap-3 sm:gap-4 text-sm flex-wrap">
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] font-medium tabular"
                title={`${pageOpens} total link open${pageOpens === 1 ? "" : "s"} across ${seenCount} email${seenCount === 1 ? "" : "s"} on this page`}
              >
                <Eye size={13} />
                {seenCount} seen
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--good)]/10 text-[var(--good-text)] font-medium tabular"
                title={`${unseenCount} unopened email${unseenCount === 1 ? "" : "s"} on this page`}
              >
                <EyeOff size={13} />
                {unseenCount} unseen
              </span>
            </div>
            {totalPages > 1 && (
              <span className="text-xs text-[var(--text-muted)] font-medium">
                (Page {page})
              </span>
            )}
          </div>
        </div>
        <p className="relative mt-3 text-xs text-[var(--text-muted)] leading-relaxed max-w-2xl">
          Every resume link is wrapped with a tracker. When HR opens it, Setu records the click and redirects them to your actual resume. You see who opened, how many times, and when.
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 flex-wrap">
        <h3 className="text-lg sm:text-xl font-semibold tracking-tight">Recent sends</h3>
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-[var(--border)] p-0.5 bg-[var(--surface-2)] text-xs font-medium">
            <button
              onClick={() => handleSort("recent")}
              className={`px-2.5 py-1 rounded-md transition-colors ${sort === "recent" ? "bg-[var(--surface)] text-[var(--text-primary)] shadow-sm font-semibold" : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"}`}
            >
              Latest sent
            </button>
            <button
              onClick={() => handleSort("opened")}
              className={`px-2.5 py-1 rounded-md transition-colors ${sort === "opened" ? "bg-[var(--surface)] text-[var(--text-primary)] shadow-sm font-semibold" : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"}`}
            >
              Latest viewed
            </button>
          </div>
          {loading && <Loader2 size={16} className="animate-spin text-[var(--text-muted)]" />}
        </div>
      </div>

      <ul className={`mt-4 sm:hidden space-y-3 ${loading ? "opacity-60 pointer-events-none" : ""}`}>
        {recent.map((send, i) => (
          <li key={i} className="rounded-xl border border-line bg-surface p-4">
            <div className="flex items-start justify-between gap-3">
              <p className="font-medium text-sm break-all">{send.to_email}</p>
              <StatusPill ok={send.success} />
            </div>
            {send.subject && (
              <p className="mt-1.5 text-sm text-ink-2 leading-snug">{send.subject}</p>
            )}
            <p className="mt-2 text-xs text-ink-3">
              {send.company && <>{send.company} · </>}
              {formatWhen(send.sent_at)}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <OpenBadge
                openCount={send.open_count}
                firstOpenedAt={send.first_opened_at}
                lastOpenedAt={send.last_opened_at}
              />
              {send.link_name && (
                <span className="inline-flex items-center gap-1 text-xs text-ink-3">
                  <FileText size={11} />
                  {send.link_name}
                </span>
              )}
            </div>
            {send.open_count > 0 && (
              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink-3">
                {send.first_opened_at && (
                  <span>First: <strong className="text-ink-2 font-medium">{formatWhen(send.first_opened_at)}</strong></span>
                )}
                {send.last_opened_at && send.open_count > 1 && (
                  <span>· Last: <strong className="text-ink-2 font-medium">{formatWhen(send.last_opened_at)}</strong></span>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>

      <div className={`mt-4 hidden sm:block scroll-x rounded-xl border border-line ${loading ? "opacity-60 pointer-events-none" : ""}`}>
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-[var(--surface-2)]">
              <Th>To</Th>
              <Th>Company</Th>
              <Th>Subject</Th>
              <Th>Link</Th>
              <Th>Opens</Th>
              <Th>First open</Th>
              <Th>Last open</Th>
              <Th>Status</Th>
              <Th>Sent</Th>
            </tr>
          </thead>
          <tbody>
            {recent.map((send, i) => (
              <tr key={i} className="border-b border-line last:border-0 hover:bg-[var(--surface-2)]/50 transition-colors">
                <td className="px-4 py-3 align-top whitespace-nowrap font-medium">
                  {send.to_email}
                </td>
                <td className="px-4 py-3 align-top whitespace-nowrap text-ink-2">
                  {send.company ?? "-"}
                </td>
                <td className="px-4 py-3 align-top text-ink-2 max-w-xs truncate">
                  {send.subject ?? "-"}
                </td>
                <td className="px-4 py-3 align-top whitespace-nowrap text-ink-2">
                  {send.link_name ?? "-"}
                </td>
                <td className="px-4 py-3 align-top whitespace-nowrap">
                  <OpenBadge
                    openCount={send.open_count}
                    firstOpenedAt={send.first_opened_at}
                    lastOpenedAt={send.last_opened_at}
                  />
                </td>
                <td className="px-4 py-3 align-top whitespace-nowrap text-ink-2">
                  {send.first_opened_at ? (
                    <span title={new Date(send.first_opened_at).toLocaleString()}>
                      {formatWhen(send.first_opened_at)}
                    </span>
                  ) : (
                    <span className="text-[var(--text-muted)]">-</span>
                  )}
                </td>
                <td className="px-4 py-3 align-top whitespace-nowrap text-ink-2">
                  {send.last_opened_at ? (
                    <span title={new Date(send.last_opened_at).toLocaleString()}>
                      {formatWhen(send.last_opened_at)}
                    </span>
                  ) : (
                    <span className="text-[var(--text-muted)]">-</span>
                  )}
                </td>
                <td className="px-4 py-3 align-top">
                  <StatusPill ok={send.success} />
                </td>
                <td className="px-4 py-3 align-top whitespace-nowrap text-ink-2">
                  <span title={new Date(send.sent_at).toLocaleString()}>
                    {formatWhen(send.sent_at)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {total > limit && (
        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[var(--text-secondary)]">
          <p className="text-xs text-[var(--text-muted)]">
            Showing <span className="font-medium text-[var(--text-primary)]">{(page - 1) * limit + 1}</span>–<span className="font-medium text-[var(--text-primary)]">{Math.min(page * limit, total)}</span> of{" "}
            <span className="font-medium text-[var(--text-primary)]">{total}</span> sends
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => goToPage(page - 1)}
              disabled={page <= 1 || loading}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-xs font-medium hover:bg-[var(--surface-2)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={14} />
              Previous
            </button>
            <span className="text-xs px-2 font-medium tabular">
              {page} / {totalPages}
            </span>
            <button
              onClick={() => goToPage(page + 1)}
              disabled={page >= totalPages || loading}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-xs font-medium hover:bg-[var(--surface-2)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Next
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function CompanyOpens({ stats, token }: { stats: Stats; token: string }) {
  const [rows, setRows] = useState<CompanyOpenStat[]>(stats.company_opens ?? []);
  const [page, setPage] = useState(stats.company_opens_page ?? 1);
  const [total, setTotal] = useState(stats.company_opens_total ?? (stats.company_opens?.length ?? 0));
  const [loading, setLoading] = useState(false);
  const [sort, setSort] = useState<"latest" | "opens">("latest");

  useEffect(() => {
    setRows(stats.company_opens ?? []);
    setPage(stats.company_opens_page ?? 1);
    setTotal(stats.company_opens_total ?? (stats.company_opens?.length ?? 0));
  }, [stats.company_opens, stats.company_opens_page, stats.company_opens_total]);

  if ((stats.company_opens ?? []).length === 0 && rows.length === 0) return null;

  const limit = 20;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  async function handleSort(newSort: "latest" | "opens") {
    if (loading) return;
    setSort(newSort);
    setLoading(true);
    try {
      const res = await fetchCompanyOpens(token, 1, limit, newSort);
      setRows(res.items);
      setTotal(res.total);
      setPage(1);
    } catch (err) {
      console.error("Failed to load company opens", err);
    } finally {
      setLoading(false);
    }
  }

  async function goToPage(p: number) {
    if (p < 1 || p > totalPages || p === page || loading) return;
    setLoading(true);
    try {
      const res = await fetchCompanyOpens(token, p, limit, sort);
      setRows(res.items);
      setTotal(res.total);
      setPage(res.page);
    } catch (err) {
      console.error("Failed to load company opens page", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mt-10">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight">Company opens</h2>
          <p className="mt-1 text-sm text-ink-2">
            Which companies opened your attached link, sorted by latest view.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-[var(--border)] p-0.5 bg-[var(--surface-2)] text-xs font-medium">
            <button
              onClick={() => handleSort("latest")}
              className={`px-2.5 py-1 rounded-md transition-colors ${sort === "latest" ? "bg-[var(--surface)] text-[var(--text-primary)] shadow-sm font-semibold" : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"}`}
            >
              Latest view
            </button>
            <button
              onClick={() => handleSort("opens")}
              className={`px-2.5 py-1 rounded-md transition-colors ${sort === "opens" ? "bg-[var(--surface)] text-[var(--text-primary)] shadow-sm font-semibold" : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"}`}
            >
              Most opens
            </button>
          </div>
          {loading && <Loader2 size={16} className="animate-spin text-[var(--text-muted)]" />}
        </div>
      </div>

      <div className={`mt-4 scroll-x rounded-xl border border-line ${loading ? "opacity-60 pointer-events-none" : ""}`}>
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-[var(--surface-2)]">
              <Th>Company</Th>
              <th className="px-4 py-2.5 text-left text-xs font-semibold text-ink-2">
                <button
                  onClick={() => handleSort("opens")}
                  className="inline-flex items-center gap-1 hover:text-[var(--text-primary)] transition-colors"
                >
                  Total opens {sort === "opens" && "↓"}
                </button>
              </th>
              <Th>Opened sends</Th>
              <Th>First open</Th>
              <th className="px-4 py-2.5 text-left text-xs font-semibold text-ink-2">
                <button
                  onClick={() => handleSort("latest")}
                  className="inline-flex items-center gap-1 hover:text-[var(--text-primary)] transition-colors"
                >
                  Last open {sort === "latest" && "↓"}
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row: CompanyOpenStat) => (
              <tr key={row.company} className="border-b border-line last:border-0 hover:bg-[var(--surface-2)]/50 transition-colors">
                <td className="px-4 py-3 align-top font-medium">{row.company}</td>
                <td className="px-4 py-3 align-top whitespace-nowrap text-ink-2">
                  {row.total_opens}
                </td>
                <td className="px-4 py-3 align-top whitespace-nowrap text-ink-2">
                  {row.opened_sends}
                </td>
                <td className="px-4 py-3 align-top whitespace-nowrap text-ink-2">
                  {row.first_opened_at ? (
                    <span title={new Date(row.first_opened_at).toLocaleString()}>
                      {formatWhen(row.first_opened_at)}
                    </span>
                  ) : "-"}
                </td>
                <td className="px-4 py-3 align-top whitespace-nowrap text-ink-2">
                  {row.last_opened_at ? (
                    <span title={new Date(row.last_opened_at).toLocaleString()}>
                      {formatWhen(row.last_opened_at)}
                    </span>
                  ) : "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {total > limit && (
        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[var(--text-secondary)]">
          <p className="text-xs text-[var(--text-muted)]">
            Showing <span className="font-medium text-[var(--text-primary)]">{(page - 1) * limit + 1}</span>–<span className="font-medium text-[var(--text-primary)]">{Math.min(page * limit, total)}</span> of{" "}
            <span className="font-medium text-[var(--text-primary)]">{total}</span> companies
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => goToPage(page - 1)}
              disabled={page <= 1 || loading}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-xs font-medium hover:bg-[var(--surface-2)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={14} />
              Previous
            </button>
            <span className="text-xs px-2 font-medium tabular">
              {page} / {totalPages}
            </span>
            <button
              onClick={() => goToPage(page + 1)}
              disabled={page >= totalPages || loading}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-xs font-medium hover:bg-[var(--surface-2)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Next
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function EmptyState() {
  return (
    <div className="rounded-2xl border border-line bg-surface p-6 sm:p-10">
      <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
        Nothing sent yet. Let&apos;s fix that.
      </h2>
      <p className="mt-3 text-ink-2 leading-relaxed max-w-md">
        Connect Setu in your assistant and ask it to apply somewhere. Every send
        and every tracked open will show up here.
      </p>
      <div className="mt-5 rounded-xl border border-line bg-[var(--plane)] p-4">
        <div className="flex items-center justify-between gap-3 mb-2">
          <span className="text-xs font-medium text-ink-3">Connector URL</span>
          <CopyButton value={MCP_URL} />
        </div>
        <code className="block text-sm scroll-x whitespace-nowrap">{MCP_URL}</code>
      </div>
      <Link
        href="/docs"
        className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] hover:underline"
      >
        Setup guide
        <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </div>
  );
}

function OpenBadge({
  openCount,
  firstOpenedAt,
  lastOpenedAt,
}: {
  openCount: number;
  firstOpenedAt?: string | null;
  lastOpenedAt?: string | null;
}) {
  if (openCount <= 0) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-[var(--surface-2)] text-[var(--text-muted)]">
        <EyeOff size={11} />
        Not opened
      </span>
    );
  }

  const parts: string[] = [];
  if (firstOpenedAt) {
    parts.push(`First: ${new Date(firstOpenedAt).toLocaleString()}`);
  }
  if (lastOpenedAt && lastOpenedAt !== firstOpenedAt) {
    parts.push(`Last: ${new Date(lastOpenedAt).toLocaleString()}`);
  }
  const title = parts.length > 0 ? parts.join(" · ") : (lastOpenedAt ? `Last opened ${formatWhen(lastOpenedAt)}` : undefined);

  return (
    <span
      title={title}
      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-[var(--good)]/10 text-[var(--good-text)]"
    >
      <Eye size={11} />
      {openCount} {openCount === 1 ? "open" : "opens"}
    </span>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="text-left font-semibold px-4 py-2.5 border-b border-line whitespace-nowrap">
      {children}
    </th>
  );
}

function GoogleMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}
