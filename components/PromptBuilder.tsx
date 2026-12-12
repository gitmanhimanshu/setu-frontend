"use client";

import { useMemo, useState } from "react";
import { Check, CheckCircle2, Copy, Sparkles, Wand2, XCircle } from "lucide-react";

type GoalMode = "hunt" | "company" | "followup" | "sheet";

export default function PromptBuilder() {
  const [goal, setGoal] = useState<GoalMode>("hunt");
  const [role, setRole] = useState("Python & Next.js Backend Engineer");
  const [location, setLocation] = useState("Remote (India / Worldwide)");
  const [targetCount, setTargetCount] = useState("5");
  const [wordLimit, setWordLimit] = useState("100");
  const [companyOrUrl, setCompanyOrUrl] = useState("posthog.com");
  const [highlightWin, setHighlightWin] = useState(
    "cut API latency by 45% using Python, Redis & PostgreSQL"
  );
  const [requireApproval, setRequireApproval] = useState(true);
  const [copied, setCopied] = useState(false);

  const generatedPrompt = useMemo(() => {
    const approvalRule = requireApproval
      ? "Show me every tailored draft with recipient email, `company`, and `source_url` and wait for my approval before sending."
      : "Send automatically once MX verification passes and skip any address marked `already_contacted`.";

    if (goal === "hunt") {
      return `Call \`get_my_profile\` and \`list_saved_links\` first.
Use \`search_jobs\` (query="${role}", location="${location}") and run \`find_multiple_company_emails(auto_discover_query="${role}", min_emails=${targetCount})\` so we collect at least ${targetCount} MX-verified, uncontacted hiring emails in one run.
For each verified contact:
- Pick my best matching saved resume (\`link_name\`).
- Write a crisp ~${wordLimit}-word personalized email mentioning 1 stack detail from their posting/site and my highlight: "${highlightWin}".
- ${approvalRule}`;
    }

    if (goal === "company") {
      return `Call \`get_my_profile\` and \`list_saved_links\`.
Target company/URL: ${companyOrUrl}
Use \`find_company_emails("${companyOrUrl}")\` (or \`scrape_careers_page\` if this is a direct job link) to locate real published HR/founder emails, then run \`verify_hr_emails\` and confirm they are not \`already_contacted\`.
Select my best matching resume for "${role}", write a personalized ~${wordLimit}-word email highlighting: "${highlightWin}".
${approvalRule}`;
    }

    if (goal === "followup") {
      return `Call \`get_followups_due(cold_after_days=4, min_gap_days=3)\` and \`get_link_activity\`.
Group leads into hot (2+ resume opens), warm (opened recently), and cold (0 opens).
- For hot & warm leads: draft ~70-word same-thread follow-ups using \`send_followup\` (keeping \`new_thread=false\`).
- For cold leads sent 4+ days ago: suggest either an alternate verified email via \`find_company_emails\` or a sharper subject line (\`new_thread=true\`).
${approvalRule}`;
    }

    return `Call \`get_my_profile\` and \`list_saved_links\`.
Import contacts using \`load_recipients_from_sheet("${companyOrUrl || "https://docs.google.com/spreadsheets/d/..."}")\` with \`verify_mx=true\`.
Filter out invalid MX domains and anyone marked \`already_contacted\`, take up to ${targetCount} new contacts, write ~${wordLimit}-word personalized emails highlighting "${highlightWin}", and ${requireApproval ? "show all drafts for my approval before calling `send_applications`." : "send them cleanly via `send_applications`."}`;
  }, [goal, role, location, targetCount, wordLimit, companyOrUrl, highlightWin, requireApproval]);

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-8">
      {/* Interactive Custom Prompt Builder */}
      <div className="rounded-2xl border border-[var(--accent)]/25 bg-[var(--surface)] p-6 sm:p-8 shadow-[var(--shadow-sm)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
              <Wand2 size={13} />
              Interactive Prompt Builder
            </span>
            <h3 className="mt-1 text-xl font-semibold tracking-tight">
              Generate a high-reply Setu prompt for your exact goal
            </h3>
          </div>
          <button
            type="button"
            onClick={copyPrompt}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--text-primary)] text-[var(--plane)] text-xs font-medium hover:opacity-90 transition-opacity"
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {copied ? "Copied Prompt!" : "Copy Custom Prompt"}
          </button>
        </div>

        {/* Mode tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {[
            { id: "hunt", label: "Auto Job Hunt (Min 5 Emails)" },
            { id: "company", label: "Target Company / URL" },
            { id: "followup", label: "Smart Follow-ups" },
            { id: "sheet", label: "Google Sheet Batch" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setGoal(tab.id as GoalMode)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                goal === tab.id
                  ? "bg-[var(--accent)]/12 border-[var(--accent)] text-[var(--accent)]"
                  : "bg-[var(--plane)] border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Inputs */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
              Target Role &amp; Tech Stack
            </label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-[var(--border)] bg-[var(--plane)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
            />
          </div>

          {goal === "company" || goal === "sheet" ? (
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                {goal === "sheet" ? "Public Google Sheet URL" : "Company Name, Domain or Job URL"}
              </label>
              <input
                type="text"
                value={companyOrUrl}
                onChange={(e) => setCompanyOrUrl(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[var(--border)] bg-[var(--plane)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
              />
            </div>
          ) : (
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                Location / Work Mode
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[var(--border)] bg-[var(--plane)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
              Your Proof / Concrete Win (1 line)
            </label>
            <input
              type="text"
              value={highlightWin}
              onChange={(e) => setHighlightWin(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-[var(--border)] bg-[var(--plane)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                Min Verified Emails
              </label>
              <select
                value={targetCount}
                onChange={(e) => setTargetCount(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[var(--border)] bg-[var(--plane)] text-sm text-[var(--text-primary)]"
              >
                <option value="5">5+ emails</option>
                <option value="8">8+ emails</option>
                <option value="10">10+ emails</option>
                <option value="15">15+ emails</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                Email Length Cap
              </label>
              <select
                value={wordLimit}
                onChange={(e) => setWordLimit(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[var(--border)] bg-[var(--plane)] text-sm text-[var(--text-primary)]"
              >
                <option value="90">~90 words (Founder)</option>
                <option value="110">~110 words (Crisp)</option>
                <option value="140">~140 words (Standard)</option>
              </select>
            </div>
          </div>
        </div>

        <label className="mt-4 inline-flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer select-none">
          <input
            type="checkbox"
            checked={requireApproval}
            onChange={(e) => setRequireApproval(e.target.checked)}
            className="rounded accent-[var(--accent)]"
          />
          Always preview drafts before sending (Recommended)
        </label>

        {/* Output Prompt */}
        <pre className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4 text-xs font-mono leading-relaxed whitespace-pre-wrap break-words text-[var(--text-primary)]">
          {generatedPrompt}
        </pre>
      </div>

      {/* How to Write a Good Prompt: Weak vs Strong */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 items-stretch">
        <div className="flex min-w-0 flex-col rounded-2xl border border-[var(--critical)]/25 bg-[var(--surface)] p-6">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--critical)]">
            <XCircle size={14} />
            Weak Prompt (Avoid)
          </div>
          <p className="mt-3 rounded-xl bg-[var(--surface-2)] p-3.5 text-xs font-mono text-[var(--text-secondary)] leading-relaxed [overflow-wrap:anywhere]">
            &ldquo;Find remote tech jobs and email HR my resume.&rdquo;
          </p>
          <ul className="mt-4 space-y-2 text-xs text-[var(--text-secondary)] [overflow-wrap:anywhere]">
            <li>• Too vague — AI stops after finding 1–2 jobs or asks repeated clarifying questions.</li>
            <li>• Doesn&apos;t specify word length, so models write 350-word generic cover letters recruiters skip.</li>
            <li>• Doesn&apos;t remind the model to verify MX records or check `already_contacted`.</li>
          </ul>
        </div>

        <div className="flex min-w-0 flex-col rounded-2xl border border-[var(--good)]/25 bg-[var(--surface)] p-6">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--good-text)]">
            <CheckCircle2 size={14} />
            Strong Prompt (High Reply Rate)
          </div>
          <p className="mt-3 rounded-xl bg-[var(--surface-2)] p-3.5 text-xs font-mono text-[var(--text-primary)] leading-relaxed [overflow-wrap:anywhere]">
            &ldquo;Call `search_jobs(query=&apos;Python FastAPI&apos;, remote_only=True)` + `find_multiple_company_emails(min_emails=5)`. Pick my backend resume, skip contacted emails, keep each pitch under 110 words referencing 1 real metric, and show drafts first.&rdquo;
          </p>
          <ul className="mt-4 space-y-2 text-xs text-[var(--text-secondary)] [overflow-wrap:anywhere]">
            <li className="flex items-start gap-1.5">
              <Sparkles size={12} className="text-[var(--accent)] shrink-0 mt-0.5" />
              Forces a minimum batch (`min_emails=5`) and exact tech stack match.
            </li>
            <li className="flex items-start gap-1.5">
              <Sparkles size={12} className="text-[var(--accent)] shrink-0 mt-0.5" />
              Keeps pitches punchy (~100 words) with zero guessed addresses.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
