"use client";

import { useState } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { deleteAccount } from "@/lib/setu";

/** Permanent account deletion. Two deliberate steps - open the confirmation,
 *  then type DELETE - because this cannot be undone. */
export default function DeleteAccountCard({
  token,
  email,
  onDeleted,
}: {
  token: string;
  email: string;
  onDeleted: (message: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ready = typed.trim() === "DELETE" && !busy;

  async function confirm() {
    if (!ready) return;
    setBusy(true);
    setError(null);
    try {
      await deleteAccount(token);
      onDeleted("Your Setu account and data have been deleted.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete the account.");
      setBusy(false);
    }
  }

  function cancel() {
    setOpen(false);
    setTyped("");
    setError(null);
  }

  return (
    <section
      className="rounded-xl border bg-surface p-5"
      style={{ borderColor: "color-mix(in srgb, var(--critical) 40%, var(--border))" }}
    >
      <div className="flex items-center gap-2">
        <Trash2 size={15} style={{ color: "var(--critical)" }} aria-hidden="true" />
        <h2 className="font-semibold text-sm">Delete account</h2>
      </div>

      {!open ? (
        <>
          <p className="mt-2 text-xs text-ink-2 leading-relaxed">
            Permanently remove your Setu account, saved links, uploaded files and send
            history, and disconnect Setu from your Google account.
          </p>
          <button
            onClick={() => setOpen(true)}
            className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors hover:bg-[var(--surface-2)]"
            style={{ color: "var(--critical)", borderColor: "var(--critical)" }}
          >
            Delete my account…
          </button>
        </>
      ) : (
        <div className="mt-3 space-y-3">
          <p className="text-xs text-ink-2 leading-relaxed">
            This permanently deletes everything Setu holds for{" "}
            <strong className="text-ink">{email}</strong>: your profile, saved links,
            uploaded files, send history and stored sign-in data. It also revokes
            Setu&apos;s access to your Google account. This cannot be undone. Emails
            already delivered cannot be recalled.
          </p>
          <label className="block text-xs text-ink-2">
            Type <code className="font-semibold text-ink">DELETE</code> to confirm
            <input
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              autoComplete="off"
              spellCheck={false}
              disabled={busy}
              className="mt-1.5 w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm outline-none focus:border-[var(--border-strong)]"
              placeholder="DELETE"
            />
          </label>
          {error && (
            <p role="alert" className="text-xs" style={{ color: "var(--critical)" }}>
              {error}
            </p>
          )}
          <div className="flex items-center gap-2">
            <button
              onClick={confirm}
              disabled={!ready}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-opacity disabled:opacity-40"
              style={{ background: "var(--critical)" }}
            >
              {busy ? <Loader2 size={13} className="animate-spin" /> : <Trash2 size={13} />}
              {busy ? "Deleting…" : "Delete permanently"}
            </button>
            <button
              onClick={cancel}
              disabled={busy}
              className="px-3 py-1.5 rounded-lg border border-line text-xs font-medium hover:border-[var(--border-strong)] transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
