/** One place for the facts the site repeats, so they can't drift apart. */

export const SETU_URL =
  process.env.NEXT_PUBLIC_SETU_URL ?? "http://localhost:8000";

export const MCP_URL = `${SETU_URL}/mcp`;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://setu.mimanasa.online";

export const CONTACT_EMAIL = "himanshuyada70@gmail.com";

/** Indian mobile number, without the +91 country code. */
export const CONTACT_PHONE = "7080159181";

export const AUTHOR = {
  name: "Himanshu Yadav",
  role: "Built and maintained by",
  jobTitle: "Full-Stack & GenAI Engineer",
  github: "https://github.com/gitmanhimanshu",
  linkedin: "https://www.linkedin.com/in/himanshu-yadav-5ba28921b/",
  leetcode: "https://leetcode.com/u/himanshuyadav45/",
  /** On-site profile page; also the base of the Person @id in structured data. */
  path: "/himanshu-yadav",
  photo: "/himanshu-yadav.jpg",
  poster: "/setu-poster-himanshu-yadav.jpg",
};

export const MIMANASA = {
  name: "Mimanasa",
  site: "https://www.mimanasa.online/"
};

export const TAGLINE = {
  hi: "एक मार्गदर्शक, आपके सपनों और अवसरों के बीच।",
  en: "A guide, between your dreams and your opportunities.",
};

// Public price label. The amount actually charged is PRO_PRICE_PAISE on the
// server, so change both together.
export const PRO_PRICE_LABEL = "₹299";

export const LIMITS = {
  perDay: 25, // Free tier daily limit
  freePerDay: 10,
  proPerDay: 100,
  perBatch: 25,
  defaultDelaySeconds: 5,
  freeEmails: 10, // alias kept for backwards compatibility
};

/** Mirrors ROLES in remote/config.py — keep the two in step. */
export const ROLES = [
  {
    id: "job_seeker",
    label: "Job seeker",
    body: "Applying for roles. Your resume link rides along with every application — Setu checks HR can actually open it before you send.",
    link: "Resume",
    required: true,
  },
  {
    id: "recruiter",
    label: "Recruiter",
    body: "Reaching out to candidates. Attach the job description, or nothing at all — Setu doesn't force a link on you.",
    link: "Job description",
    required: false,
  },
  {
    id: "professional",
    label: "Professional",
    body: "Clients, partners, cold outreach. Add a portfolio link if it helps; skip it if it doesn't.",
    link: "Portfolio",
    required: false,
  },
];

/**
 * MCP clients.
 *
 * `tested` is the honest distinction: Setu is a remote MCP server speaking
 * Streamable HTTP + OAuth, so any spec-compliant client should work — but
 * "should work" and "we ran it" are different claims, and the site says which
 * is which rather than implying endorsement by any of these vendors.
 */
export const CLIENTS = [
  { name: "Claude", note: "claude.ai connectors", tested: true },
  { name: "Claude Code", note: "CLI", tested: true },
  { name: "ChatGPT", note: "Developer mode, paid plans", tested: true },
  { name: "OpenCode", note: "remote MCP", tested: true },
  { name: "Antigravity", note: "via mcp-remote bridge", tested: true },
  { name: "Cursor", note: "remote MCP", tested: false },
  { name: "VS Code", note: "MCP extension", tested: false },
  { name: "Windsurf", note: "remote MCP", tested: false },
  { name: "Codex CLI", note: "remote MCP", tested: false },
  { name: "Antigravity CLI", note: "agy", tested: false },
  { name: "Gemini CLI", note: "paid API key only", tested: false },
  { name: "Cline", note: "remote MCP", tested: false },
  { name: "Continue.dev", note: "remote MCP", tested: false },
  { name: "Roo Code", note: "remote MCP", tested: false },
  { name: "Zed", note: "remote MCP", tested: false },
  { name: "Goose", note: "Streamable HTTP", tested: false },
  { name: "Le Chat", note: "Mistral custom connector", tested: false },
];

export type Tool = {
  name: string;
  purpose: string;
  input: { name: string; type: string; required: boolean; desc: string }[];
  output: string;
  example: string;
  destructive?: boolean;
};

export const TOOLS: Tool[] = [
  {
    name: "get_my_profile",
    purpose:
      "Who you are, your role, saved links, profile details (LinkedIn, GitHub, reason for job change, custom metadata), plan, and remaining quota. The assistant should call this first — everything else depends on it.",
    input: [],
    output:
      "email, name, role, link, default_link_name, links[], link_saved, link_required, linkedin_url, github_url, reason_for_job_change, extra_data, plan, subscribed_at, subscription_ends_at, total_sent, free_remaining, sent_last_24h, daily_limit, remaining_today, setup_needed",
    example: `{
  "email": "you@gmail.com",
  "name": "Himanshu Yadav",
  "role": "job_seeker",
  "role_label": "Job seeker",
  "link": "https://drive.google.com/file/d/…",
  "link_label": "Resume",
  "link_saved": true,
  "link_required": true,
  "linkedin_url": "https://linkedin.com/in/himanshu",
  "github_url": "https://github.com/gitmanhimanshu",
  "reason_for_job_change": "Looking for high-ownership senior engineering roles",
  "extra_data": {
    "skills": ["Python", "FastAPI", "React"],
    "target_roles": ["Senior Fullstack Engineer"]
  },
  "plan": "free",
  "total_sent": 3,
  "free_email_limit": 10,
  "free_remaining": 7,
  "pro_email_limit": 100,
  "sent_last_24h": 3,
  "daily_limit": 10,
  "remaining_today": 22,
  "setup_needed": null
}`,
  },
  {
    name: "update_profile",
    purpose:
      "Updates candidate or outreach details: LinkedIn profile URL, GitHub URL, reason for job change, or custom metadata (JSON) like skills and target roles. The assistant uses this context to write personalized outreach emails.",
    input: [
      {
        name: "linkedin_url",
        type: "string",
        required: false,
        desc: "Public LinkedIn profile URL (https://linkedin.com/in/...)",
      },
      {
        name: "github_url",
        type: "string",
        required: false,
        desc: "Public GitHub profile URL (https://github.com/...)",
      },
      {
        name: "reason_for_job_change",
        type: "string",
        required: false,
        desc: "Why you are exploring new roles and what opportunities you are looking for",
      },
      {
        name: "extra_data_json",
        type: "string",
        required: false,
        desc: "JSON string or text note of skills, preferences, or custom background details",
      },
    ],
    output: "success, linkedin_url, github_url, reason_for_job_change, extra_data",
    example: `{
  "success": true,
  "linkedin_url": "https://linkedin.com/in/himanshu",
  "github_url": "https://github.com/gitmanhimanshu",
  "reason_for_job_change": "Seeking high-ownership engineering roles in early-stage products",
  "extra_data": {
    "skills": ["Python", "TypeScript", "Next.js"],
    "preferred_location": "Remote"
  }
}`,
  },
  {
    name: "set_role",
    purpose:
      "Sets what the user does — job_seeker, recruiter, or professional. The role decides what link rides along with their emails and whether one is required at all. Ask the user; never infer it. Changeable any time.",
    input: [
      {
        name: "role",
        type: "string",
        required: true,
        desc: "job_seeker | recruiter | professional",
      },
    ],
    output: "success, role, role_label, link_label, link_required, next_step",
    example: `{
  "success": true,
  "role": "recruiter",
  "role_label": "Recruiter",
  "link_label": "Job description",
  "link_required": false,
  "next_step": "Optional: ask if they want a job description
   link on their emails."
}`,
  },
  {
    name: "save_link",
    purpose:
      "Saves a URL the server can attach to emails. What it is depends on the role — a resume for a job seeker, a job description for a recruiter, a portfolio for a professional. Save as many named links as you like and mark one default. Give each a description of what it emphasises, and the assistant can match the right one to a job description instead of guessing from the name.",
    input: [
      {
        name: "link",
        type: "string",
        required: true,
        desc: "Public http(s) URL — Drive, Dropbox, personal site",
      },
      {
        name: "name",
        type: "string",
        required: false,
        desc: "Optional saved name like default, backend, design",
      },
      {
        name: "description",
        type: "string",
        required: false,
        desc: "What this version emphasises — \"backend: Postgres, Go, queues\". Used to match a resume to a job description",
      },
      {
        name: "make_default",
        type: "bool",
        required: false,
        desc: "Whether this saved link becomes the default attached link",
      },
    ],
    output: "success, name, link, is_default, default_link_name, links[], link_label, detail — or an error explaining the rejection",
    example: `{
  "success": true,
  "name": "backend",
  "link": "https://drive.google.com/file/d/…",
  "is_default": false,
  "default_link_name": "default"
}`,
  },
  {
    name: "list_saved_links",
    purpose:
      "Lists every saved link with its description and marks which is default. Called before sending when several resumes exist, so the assistant can read each description against the job description and pick the closest — or ask you when none clearly fits.",
    input: [],
    output: "default_link_name, default_link, links[]",
    example: `{
  "default_link_name": "default",
  "default_link": "https://drive.google.com/file/d/…",
  "links": [
    { "name": "backend", "url": "https://resume.example/backend.pdf",
      "description": "Backend: Postgres, Go, queues", "is_default": true },
    { "name": "frontend", "url": "https://resume.example/frontend.pdf",
      "description": "Frontend: React, design systems", "is_default": false }
  ]
}`,
  },
  {
    name: "set_default_link",
    purpose:
      "Changes which saved link is attached by default on future sends.",
    input: [
      { name: "name", type: "string", required: true, desc: "Saved link name" },
    ],
    output: "success, default_link_name, link, links[]",
    example: `{
  "success": true,
  "default_link_name": "backend",
  "link": "https://resume.example/backend.pdf"
}`,
  },
  {
    name: "delete_link",
    purpose:
      "Deletes one saved link by name. If it was the default, Setu promotes another saved link or clears the default.",
    input: [
      { name: "name", type: "string", required: true, desc: "Saved link name" },
    ],
    output: "success, deleted, default_link_name, link, links[]",
    example: `{
  "success": true,
  "deleted": "design",
  "default_link_name": "backend"
}`,
  },
  {
    name: "verify_hr_emails",
    purpose:
      "Advisory. Checks whether an address's domain can actually receive mail, and flags addresses that look constructed from a naming pattern rather than found on a page. Does not block sending unless VERIFY_HR_EMAILS is enabled on the server.",
    input: [
      {
        name: "candidates",
        type: "Candidate[]",
        required: true,
        desc: "Each: email, company, source_url (the page you saw it on)",
      },
    ],
    output: "checked, usable, rejected, results[] with reasons and warnings",
    example: `{
  "checked": 2,
  "usable": 1,
  "rejected": 1,
  "results": [
    { "email": "careers@acme.com", "ok": true,
      "detail": "MX: aspmx.l.google.com" },
    { "email": "hr@acme-inc.io", "ok": false,
      "reasons": ["acme-inc.io: domain does not exist"] }
  ]
}`,
  },
  {
    name: "send_application",
    purpose:
      "Sends one email from your Gmail — any email, not only applications: meeting requests, follow-ups, greetings. Irreversible. Refuses if no role is set, if the role needs a link and none is saved, if the free allowance is spent, or if the daily limit is reached. Your link is appended by default; include_link=false leaves it off.",
    input: [
      { name: "to", type: "string", required: true, desc: "Recipient address" },
      { name: "subject", type: "string", required: true, desc: "Subject line" },
      { name: "body", type: "string", required: true, desc: "Plain text body" },
      { name: "company", type: "string", required: false, desc: "For your history" },
      { name: "source_url", type: "string", required: false, desc: "Where the address came from" },
      { name: "link_name", type: "string", required: false, desc: "Which saved link to attach for this send" },
      { name: "include_link", type: "bool", required: false, desc: "Default true. false = don't append your saved link (general messages)" },
      { name: "reply_to_send_id", type: "int", required: false, desc: "Optional send_id to send as a same-thread Gmail reply" },
    ],
    output: "success, to, subject, message_id, thread_id, rfc_message_id, link_name, track_id — or success:false with error",
    example: `{
  "success": true,
  "to": "careers@acme.com",
  "subject": "Application for Backend Engineer at Acme",
  "message_id": "18f2a9c4d5e6b7a8",
  "thread_id": "18f2a9c4d5e6b7a8"
}`,
    destructive: true,
  },
  {
    name: "send_followup",
    purpose:
      "Sends a follow-up email replying inside the same Gmail thread (sets threadId, In-Reply-To, and References automatically, with Re: subject by default). Supports switching to a fresh subject/thread for cold unopened emails.",
    input: [
      { name: "body", type: "string", required: true, desc: "Follow-up message body" },
      { name: "send_id", type: "int", required: false, desc: "Original send_id from get_followups_due or get_sent_history" },
      { name: "to", type: "string", required: false, desc: "Recipient email (used if send_id is omitted)" },
      { name: "subject", type: "string", required: false, desc: "Optional subject override (defaults to Re: <original_subject>)" },
      { name: "new_thread", type: "bool", required: false, desc: "Default false. true = start a fresh thread when trying a new subject on cold leads" },
      { name: "include_link", type: "bool", required: false, desc: "Default false for same-thread replies" },
      { name: "attach_pdf", type: "bool", required: false, desc: "Default false for same-thread replies" },
    ],
    output: "success, to, subject, message_id, thread_id, rfc_message_id, in_reply_to, replied_in_thread, followup_number",
    example: `{
  "success": true,
  "to": "careers@acme.com",
  "subject": "Re: Application for Backend Engineer at Acme",
  "thread_id": "18f2a9c4d5e6b7a8",
  "replied_in_thread": true,
  "followup_number": 1
}`,
    destructive: true,
  },
  {
    name: "send_applications",
    purpose:
      "Sends a batch of emails — applications or any other kind — pausing between each so Gmail doesn't read the run as automated. Capped at 25 per call, so you review as you go instead of finding out afterwards.",
    input: [
      {
        name: "applications",
        type: "Application[]",
        required: true,
        desc: "Each: to, subject, body, company, source_url, optional link_name — max 25",
      },
      {
        name: "delay_seconds",
        type: "int",
        required: false,
        desc: "Pause between sends. Defaults to the server's EMAIL_DELAY (5s)",
      },
      {
        name: "include_link",
        type: "bool",
        required: false,
        desc: "Default true. false = don't append your saved link to any message in the batch",
      },
    ],
    output: "sent, failed, skipped, skipped_details[], results[], remaining_today",
    example: `{
  "success": true,
  "sent": 8,
  "failed": 0,
  "skipped": 1,
  "skipped_details": [
    { "to": "hr@x.com", "reason": "daily limit reached" }
  ],
  "remaining_today": 60
}`,
    destructive: true,
  },
  {
    name: "get_my_stats",
    purpose:
      "Your numbers at a glance — lifetime and last-24h sends, companies reached, failures, remaining quota, plan, and the last few sends. The assistant calls this when you ask \"how many emails have I sent?\" or \"show my stats\".",
    input: [],
    output:
      "email, name, plan, total_sent, total_failed, total_opens, opened_sends, companies_reached, sent_last_24h, daily_limit, remaining_today, free_remaining, subscription_ends_at, recent[5]",
    example: `{
  "plan": "free",
  "total_sent": 12,
  "total_failed": 1,
  "companies_reached": 9,
  "sent_last_24h": 3,
  "daily_limit": 10,
  "remaining_today": 7,
  "free_remaining": 7,
  "recent": [
    { "to_email": "careers@acme.com", "company": "Acme",
      "success": true, "sent_at": "2026-07-19T09:22:04+00:00" }
  ]
}`,
  },
  {
    name: "get_link_activity",
    purpose:
      "Who has been opening the links you sent, and what to do about it. Reads the open count together with how recently it happened and how long ago the mail went out, then orders the list so the ones worth acting on come first. hot = opened several times, someone came back or forwarded it. warm = opened in the last couple of days. cold = sent days ago and never opened, which is usually a wrong address or a spam folder rather than disinterest.",
    input: [
      { name: "limit", type: "int", required: false, desc: "How many sends to read. Default 50" },
    ],
    output: "counts, needs_attention[], all[], note",
    example: `{
  "counts": { "hot": 1, "warm": 1, "cold": 1 },
  "needs_attention": [
    {
      "company": "Acme Corp",
      "signal": "hot",
      "headline": "Acme Corp opened your link 4 times",
      "action": "Strong interest — following up now is well timed.",
      "open_count": 4
    }
  ],
  "note": "An open means the tracked link was fetched. It is a
   signal, not proof that the recipient read the email."
}`,
  },
  {
    name: "get_sent_history",
    purpose:
      "Everything you've sent through Setu, newest first. The record survives across sessions, which is what makes duplicate-send prevention possible.",
    input: [
      { name: "limit", type: "int", required: false, desc: "How many rows. Default 20" },
    ],
    output: "sent_last_24h, daily_limit, entries[]",
    example: `{
  "sent_last_24h": 8,
  "daily_limit": 10,
  "entries": [
    { "to_email": "careers@acme.com", "company": "Acme",
      "success": true, "message_id": "18f2a9c4d5e6b7a8",
      "sent_at": "2026-07-15T09:22:04+00:00" }
  ]
}`,
  },
  {
    name: "get_followups_due",
    purpose:
      "Finds sent emails due for a follow-up, grouped by hot/warm/opened/cold signals per conversation thread. Respects follow-up cooldowns and caps, tells you how many cold companies never opened, and recommends either same-thread replies or changing the subject line.",
    input: [
      { name: "cold_after_days", type: "int", required: false, desc: "Days with 0 opens before flagging as cold. Default 4" },
      { name: "min_gap_days", type: "int", required: false, desc: "Minimum days between follow-ups on the same thread. Default 3" },
      { name: "max_followups", type: "int", required: false, desc: "Max follow-ups per thread. Default 3" },
      { name: "signal_filter", type: "string", required: false, desc: "Optional filter: hot | warm | opened | cold" },
      { name: "limit", type: "int", required: false, desc: "Max due items to return. Default 50" },
    ],
    output: "total_threads_checked, total_due, counts, digest, due[], waiting_or_capped, note",
    example: `{
  "total_due": 5,
  "counts": { "hot": 1, "cold": 4 },
  "digest": "1 hot (opened 3+ times — follow up in-thread today); 4 cold (sent 4+ days ago with 0 opens — consider changing the subject line)",
  "due": [
    {
      "send_id": 42,
      "company": "Acme Corp",
      "signal": "hot",
      "strategy": "same_thread_reply",
      "suggested_subject": "Re: Application for Backend Engineer at Acme",
      "can_reply_in_thread": true,
      "followup_number": 1
    }
  ]
}`,
  },
  {
    name: "scrape_careers_page",
    purpose:
      "Built-in free crawler: fetches a public company website, careers page, or Greenhouse/Lever ATS board and extracts clean page text, published emails (including mailto: and obfuscated formats), MX status, already_contacted flags, and career/ATS links—without needing external scraping plugins.",
    input: [
      { name: "url", type: "string", required: true, desc: "Public http(s) URL of the company or careers page" },
      { name: "max_chars", type: "int", required: false, desc: "Max characters of extracted text. Default 8000" },
    ],
    output: "success, url, final_url, title, description, emails[], ats_links[], career_links[], text, ats_jobs",
    example: `{
  "success": true,
  "title": "Careers at Acme",
  "emails": [
    { "email": "careers@acme.com", "category": "hiring", "mx_ok": true, "already_contacted": false }
  ],
  "ats_links": [
    { "provider": "greenhouse", "url": "https://boards.greenhouse.io/acme" }
  ]
}`,
  },
  {
    name: "find_company_emails",
    purpose:
      "Built-in free email finder: crawls a company domain's homepage plus /careers, /jobs, /contact, /about, and /team pages in parallel to discover verified hiring and contact emails with exact source_url citations.",
    input: [
      { name: "company_domain", type: "string", required: true, desc: "Company domain or URL (e.g. 'razorpay.com')" },
      { name: "max_pages", type: "int", required: false, desc: "Max pages to crawl on the domain. Default 6" },
      { name: "exhaustive", type: "bool", required: false, desc: "Also try Certificate-Transparency subdomains, ~40 extra career/contact paths (incl. /career, /vacancies, German/Spanish/French pages), JavaScript-only pages rendered by Jina Reader, gzipped sitemaps, job-description PDFs, job boards that publish the address (web search) and archived copies of the site. Slower (up to ~30s). Emails with archived=true came from an old snapshot. Default false" },
    ],
    output: "success, domain, pages_checked[], emails[], ats_links[], exhaustive_sources[]",
    example: `{
  "success": true,
  "domain": "acme.com",
  "emails": [
    { "email": "talent@acme.com", "category": "hiring", "mx_ok": true, "source_url": "https://acme.com/careers" }
  ]
}`,
  },
  {
    name: "load_recipients_from_sheet",
    purpose:
      "Imports HR/recruiter contacts directly from a public Google Sheet ('Anyone with the link can view') via CSV export, maps flexible column headers, checks MX records, and marks addresses you already emailed.",
    input: [
      { name: "sheet_url", type: "string", required: true, desc: "Public Google Sheets URL" },
      { name: "verify_mx", type: "bool", required: false, desc: "Check domain MX records per unique domain. Default true" },
      { name: "limit", type: "int", required: false, desc: "Max rows to import. Default 100" },
    ],
    output: "success, count, new_count, already_contacted_count, recipients[]",
    example: `{
  "success": true,
  "count": 15,
  "new_count": 13,
  "already_contacted_count": 2,
  "recipients": [
    { "name": "Priya", "email": "careers@acme.com", "company": "Acme", "mx_ok": true, "already_contacted": false }
  ]
}`,
  },
  {
    name: "search_jobs",
    purpose:
      "Built-in free job search across 8 public job boards: Remotive, Arbeitnow, Remote OK, Hacker News Who is Hiring, Jobicy, Himalayas, Working Nomads, and We Work Remotely. Returns normalized openings with direct published emails, company domains, apply URLs, and already_contacted flags using TTL-cached public JSON/RSS APIs.",
    input: [
      { name: "query", type: "string", required: false, desc: "Keywords such as 'python backend', 'react', or 'ai engineer'" },
      { name: "location", type: "string", required: false, desc: "Optional location filter such as 'remote', 'india', or 'europe'" },
      { name: "remote_only", type: "bool", required: false, desc: "Only return remote openings. Default false" },
      { name: "sources", type: "string[]", required: false, desc: "Optional subset of: remotive, arbeitnow, remoteok, hn, jobicy, himalayas, workingnomads, weworkremotely" },
      { name: "has_email_only", type: "bool", required: false, desc: "Only return jobs that already include a published HR/founder email" },
      { name: "limit", type: "int", required: false, desc: "Max results (1-50). Default 20" },
    ],
    output: "success, total_matches, returned, sources, attribution, jobs[]",
    example: `{
  "success": true,
  "returned": 5,
  "jobs": [
    {
      "source": "hn",
      "company": "Acme AI",
      "company_domain": "acme.ai",
      "title": "Founding Backend Engineer",
      "location": "Remote",
      "new_emails": ["founders@acme.ai"],
      "source_url": "https://news.ycombinator.com/item?id=50716612"
    }
  ]
}`,
  },
  {
    name: "find_multiple_company_emails",
    purpose:
      "Deep-crawls multiple company domains concurrently in an adaptive loop until at least `min_emails` (default 5) MX-verified, uncontacted HR/hiring emails are gathered. Can auto-discover extra hiring companies from live job boards via `auto_discover_query`, decodes Cloudflare email protection & JSON-LD, and follows 2-hop career/team/ATS/sitemap links.",
    input: [
      { name: "companies", type: "string[]", required: false, desc: "List of company domains or URLs (e.g. ['razorpay.com', 'posthog.com'])" },
      { name: "auto_discover_query", type: "string", required: false, desc: "Optional role keywords (e.g. 'python backend') to auto-discover extra companies until min_emails is met" },
      { name: "min_emails", type: "int", required: false, desc: "Minimum verified uncontacted emails to collect (1-30). Default 5" },
      { name: "max_pages_per_company", type: "int", required: false, desc: "Max deep pages per domain (1-15). Default 8" },
      { name: "max_companies", type: "int", required: false, desc: "Max companies to crawl per run (1-20). Default 12" },
      { name: "exhaustive", type: "bool", required: false, desc: "If the target is still not met, re-crawl up to 4 companies that gave nothing with the slower sources (CT-log subdomains, extra paths, JS-rendered pages, gz sitemaps, PDFs, web search, web archive). Default true" },
    ],
    output: "success, target_met, usable_emails_count, companies_crawled[], emails[], rescue_pass, next_step_hint",
    example: `{
  "success": true,
  "min_emails_target": 5,
  "target_met": true,
  "usable_emails_count": 7,
  "companies_crawled_count": 4,
  "emails": [
    { "email": "careers@acme.ai", "company": "Acme AI", "mx_ok": true, "already_contacted": false }
  ]
}`,
  },
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: "What is Setu and who built it?",
    a: "Setu is a free email MCP server that lets AI assistants such as Claude and ChatGPT send email from your own Gmail account. It is built and maintained by Himanshu Yadav, a software developer.",
  },
  {
    q: "What is MCP?",
    a: "Model Context Protocol — an open standard for connecting AI assistants to external tools. Instead of every assistant building its own Gmail integration, a tool exposes an MCP server once and any compatible client can use it. Setu is such a server.",
  },
  {
    q: "Do I need to install anything?",
    a: "No. Setu is a hosted remote MCP server, not a package. You add one URL to your assistant and sign in with Google. There is no npm install, no config file to hand-edit, and nothing running on your machine.",
  },
  {
    q: "Which assistants work with Setu?",
    a: "Claude (claude.ai connectors), Claude Code, ChatGPT (Developer mode, paid plans), OpenCode and Antigravity (through the mcp-remote bridge) are tested. Setu speaks standard Streamable HTTP MCP with OAuth, so other spec-compliant clients — Cursor, VS Code, Windsurf, Codex CLI, Cline, Continue.dev, Roo Code, Zed, Goose, Le Chat — should work, but we haven't verified each one. The docs have a setup section for every client listed.",
  },
  {
    q: "How is Gmail authenticated?",
    a: "Google OAuth. You sign in on Google's own page; Setu never sees your password. Google returns a token scoped to sending only, and that token is what Setu uses on your behalf.",
  },
  {
    q: "Can Setu read my inbox?",
    a: "No — and not as a policy choice. Setu requests exactly one Gmail permission: gmail.send. Reading mail requires gmail.readonly, which Setu never asks for and cannot use. Even a stolen token could not open your mail.",
  },
  {
    q: "Where do HR replies go?",
    a: "Straight to your inbox, like any other email. Setu never sees them — the send-only scope means there is no mechanism by which it could.",
  },
  {
    q: "Does Setu store my Google password or tokens?",
    a: "Neither. There is no password (Google handles login), and the sign-in session tokens that keep your assistant connected are stored encrypted and deleted when you delete your account. The database holds your outreach profile (name, email, saved links, optional LinkedIn/GitHub links, job change reason, custom metadata) and send history. Nothing else.",
  },
  {
    q: "Is my resume uploaded to your server?",
    a: "No. Setu stores a link, not a file, and appends that link to each application. Your resume stays wherever you host it — Drive, Dropbox, your own site.",
  },
  {
    q: "Why does Setu reject my resume link?",
    a: "Almost always because it isn't shared publicly. Setu fetches the URL; if it redirects to a sign-in page, HR would see 'Request access' instead of your resume — and you'd never know. Set the file to 'Anyone with the link can view'.",
  },
  {
    q: "Can it send without me seeing the email first?",
    a: `The tools tell the assistant to show you every recipient and a full draft, and to get approval before calling a send tool. That instruction is strong but it is guidance to a model, not a mechanical lock. The mechanical limits are elsewhere: ${LIMITS.perBatch} per batch, ${LIMITS.freePerDay} per day, no duplicates, and no send at all without a resume link.`,
  },
  {
    q: "How many emails can I send?",
    a: `${LIMITS.freePerDay} emails per day, free (${LIMITS.perBatch} per batch, resetting daily at UTC midnight). Staying safely below Gmail's ceiling protects your account's sending reputation.`,
  },
  {
    q: "Why the delay between emails?",
    a: "Sending a burst is one of the patterns Gmail treats as automation. A few seconds between each keeps the run looking like a person working through a list, which is what it is.",
  },
  {
    q: "Will it email the same company twice?",
    a: "No. Setu records every successful send and can check a list against that history before you send. The record persists across sessions and clients.",
  },
  {
    q: "Why does Google say 'this app isn't verified'?",
    a: "Because it hasn't finished Google's review yet. Click Advanced → Go to Setu. The word 'unsafe' is Google's wording for 'not reviewed', not a finding about Setu. The permission screen after it is the real answer: Send email on your behalf, and nothing else.",
  },
  {
    q: "Can I revoke access?",
    a: "Any time, without asking us. Go to myaccount.google.com/permissions, find Setu, and remove it. The token stops working immediately.",
  },
  {
    q: "Does Setu write the emails?",
    a: "No — your assistant does. That's the point of the design. Claude knows your background from the conversation and can read the actual job posting; a template on our server never could. Setu owns the parts a model shouldn't be trusted with: identity, limits, and the send itself.",
  },

  {
    q: "What happens to my data if I stop using it?",
    a: "Revoke access in your Google account and the token dies. Email support to have your row deleted outright — the data is a resume link and a send log, so there is not much to it.",
  },
];
