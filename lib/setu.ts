export type SavedLink = {
  name: string;
  url: string;
  updated_at: string;
  is_default: boolean;
};

export type CompanyOpenStat = {
  company: string;
  total_opens: number;
  opened_sends: number;
  first_opened_at: string | null;
  last_opened_at: string | null;
};

export type Send = {
  id?: number;
  to_email: string;
  company: string | null;
  subject: string | null;
  success: boolean;
  error: string | null;
  sent_at: string;
  open_count: number;
  first_opened_at: string | null;
  last_opened_at: string | null;
  link_name: string | null;
  thread_id?: string | null;
  is_followup?: boolean;
  parent_send_id?: number | null;
};

export type Stats = {
  email: string;
  name: string | null;
  role: string | null;
  role_label: string | null;
  link: string | null;
  default_link_name: string | null;
  links: SavedLink[];
  link_label: string | null;
  metadata?: Record<string, any>;
  linkedin_url?: string | null;
  github_url?: string | null;
  reason_for_job_change?: string | null;
  extra_data?: Record<string, any> | null;
  plan: string;
  subscribed_at: string | null;
  subscription_ends_at: string | null;
  free_email_limit: number | null;
  free_remaining: number | null;
  pro_email_limit?: number | null;
  payments_enabled?: boolean;
  pro_price_paise?: number;
  pro_currency?: string;
  pro_period_days?: number;
  remaining_today?: number | null;
  total_sent: number;
  total_failed: number;
  total_opens: number;
  opened_sends: number;
  sent_last_24h: number;
  daily_limit: number | null;
  companies: number;
  company_opens: CompanyOpenStat[];
  company_opens_total?: number;
  company_opens_page?: number;
  company_opens_limit?: number;
  company_opens_total_pages?: number;
  recent: Send[];
  recent_total?: number;
  recent_page?: number;
  recent_limit?: number;
  recent_total_pages?: number;
};

export type PaginatedResponse<T> = {
  items: T[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
};

export type LinksResponse = {
  success?: boolean;
  detail?: string;
  default_link_name: string | null;
  link: string | null;
  links: SavedLink[];
};

export type ProfileResponse = {
  success?: boolean;
  linkedin_url?: string | null;
  github_url?: string | null;
  reason_for_job_change?: string | null;
  extra_data?: Record<string, any> | null;
  role?: string | null;
  name?: string | null;
  email?: string;
  error?: string;
};

export const SETU_URL =
  process.env.NEXT_PUBLIC_SETU_URL ?? "http://localhost:8000";

async function parseResponse<T>(res: Response): Promise<T> {
  if (res.status === 401) throw new Error("Your session expired. Sign in again.");
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error ?? `Setu server returned ${res.status}`);
  }
  return data as T;
}

export async function fetchStats(accessToken: string): Promise<Stats> {
  const res = await fetch(`${SETU_URL}/api/stats`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
  });
  return parseResponse<Stats>(res);
}

export async function fetchSends(
  accessToken: string,
  page = 1,
  limit = 20,
  sort = "recent"
): Promise<PaginatedResponse<Send>> {
  try {
    const res = await fetch(`${SETU_URL}/api/sends?page=${page}&limit=${limit}&sort=${sort}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    });
    if (res.ok) {
      return await parseResponse<PaginatedResponse<Send>>(res);
    }
  } catch (err) {
    console.warn("Direct /api/sends call failed, trying /api/stats fallback", err);
  }

  const res = await fetch(
    `${SETU_URL}/api/stats?sends_page=${page}&sends_limit=${limit}&sends_sort=${sort}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    }
  );
  const data = await parseResponse<Stats>(res);
  const items = data.recent ?? [];
  const total = data.recent_total ?? data.total_sent ?? items.length;
  const total_pages =
    data.recent_total_pages ?? Math.max(1, Math.ceil(total / limit));
  return {
    items,
    total,
    page,
    limit,
    total_pages,
  };
}

export async function fetchCompanyOpens(
  accessToken: string,
  page = 1,
  limit = 20,
  sort = "latest"
): Promise<PaginatedResponse<CompanyOpenStat>> {
  try {
    const res = await fetch(
      `${SETU_URL}/api/company_opens?page=${page}&limit=${limit}&sort=${sort}`,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
        cache: "no-store",
      }
    );
    if (res.ok) {
      return await parseResponse<PaginatedResponse<CompanyOpenStat>>(res);
    }
  } catch (err) {
    console.warn("Direct /api/company_opens call failed, trying /api/stats fallback", err);
  }

  const res = await fetch(
    `${SETU_URL}/api/stats?company_page=${page}&company_limit=${limit}&company_sort=${sort}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    }
  );
  const data = await parseResponse<Stats>(res);
  const items = data.company_opens ?? [];
  const total = data.company_opens_total ?? items.length;
  const total_pages =
    data.company_opens_total_pages ?? Math.max(1, Math.ceil(total / limit));
  return {
    items,
    total,
    page,
    limit,
    total_pages,
  };
}

export async function saveLink(
  accessToken: string,
  link: string,
  name: string,
  makeDefault = false
): Promise<LinksResponse> {
  const res = await fetch(`${SETU_URL}/api/link`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ link, name, make_default: makeDefault }),
  });
  return parseResponse<LinksResponse>(res);
}

export async function deleteLink(
  accessToken: string,
  name: string
): Promise<LinksResponse> {
  const res = await fetch(`${SETU_URL}/api/link`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });
  return parseResponse<LinksResponse>(res);
}

export async function setDefaultLink(
  accessToken: string,
  name: string
): Promise<LinksResponse> {
  const res = await fetch(`${SETU_URL}/api/link/default`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });
  return parseResponse<LinksResponse>(res);
}

export async function updateProfileMetadata(
  accessToken: string,
  metadata: Record<string, any>
): Promise<{ success: boolean; message?: string; metadata: Record<string, any> }> {
  const res = await fetch(`${SETU_URL}/api/profile/metadata`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(metadata),
  });
  return parseResponse<{ success: boolean; message?: string; metadata: Record<string, any> }>(res);
}

export async function fetchProfile(
  accessToken: string
): Promise<ProfileResponse> {
  const res = await fetch(`${SETU_URL}/api/profile`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
  });
  return parseResponse<ProfileResponse>(res);
}

export async function updateProfile(
  accessToken: string,
  profile: {
    linkedin_url?: string | null;
    github_url?: string | null;
    reason_for_job_change?: string | null;
    extra_data?: Record<string, any> | null;
  }
): Promise<ProfileResponse> {
  const res = await fetch(`${SETU_URL}/api/profile`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(profile),
  });
  return parseResponse<ProfileResponse>(res);
}

export function formatWhen(iso: string): string {
  const then = new Date(iso).getTime();
  const mins = Math.round((Date.now() - then) / 60000);

  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  if (mins < 1440) return `${Math.round(mins / 60)}h ago`;
  if (mins < 10080) return `${Math.round(mins / 1440)}d ago`;
  return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export function formatOpenCount(n: number): string {
  if (n <= 0) return "Not opened yet";
  if (n === 1) return "Opened once";
  return `Opened ${n} times`;
}

/* --- Uploaded files -------------------------------------------------------
 *
 * For the resume that only exists on the user's computer. An assistant can
 * never do this: it receives a PDF's extracted text, never the bytes, so the
 * browser is the only place the real file can enter the system.
 */

export type StoredFile = {
  id: string;
  filename: string;
  content_type: string;
  size: number;
  created_at: string;
};

export type FilesResponse = {
  files: StoredFile[];
  storage_used: number;
  storage_limit: number;
  max_files: number;
  max_file_bytes: number;
};

export function fileUrl(id: string): string {
  return `${SETU_URL}/f/${id}`;
}

export async function fetchFiles(accessToken: string): Promise<FilesResponse> {
  const res = await fetch(`${SETU_URL}/api/files`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
  });
  return parseResponse<FilesResponse>(res);
}

export async function uploadFile(
  accessToken: string,
  file: File
): Promise<{ id: string; filename: string; size: number; url: string }> {
  const body = new FormData();
  body.append("file", file);
  // Content-Type is deliberately unset: the browser must add the multipart
  // boundary itself, and setting it by hand breaks the parse server-side.
  const res = await fetch(`${SETU_URL}/api/files`, {
    method: "POST",
    headers: { Authorization: `Bearer ${accessToken}` },
    body,
  });
  return parseResponse(res);
}

export async function deleteFile(
  accessToken: string,
  id: string
): Promise<{ success: boolean }> {
  const res = await fetch(`${SETU_URL}/api/files/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  return parseResponse(res);
}

/* --- Account deletion -----------------------------------------------------
 *
 * Permanent. The server requires the literal word DELETE so a stray request
 * cannot do it, and it also revokes Setu's Google access on the way out.
 */

export type DeleteAccountResponse = {
  success: boolean;
  deleted: Record<string, number>;
  google_access_revoked: boolean;
  note?: string;
};

export async function deleteAccount(
  accessToken: string
): Promise<DeleteAccountResponse> {
  const res = await fetch(`${SETU_URL}/api/account`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ confirm: "DELETE" }),
  });
  return parseResponse<DeleteAccountResponse>(res);
}

/* --- Pro plan checkout (Razorpay) -----------------------------------------
 *
 * The server sets the price and returns the public key id with the order. The
 * key secret never reaches the browser.
 */

export type CreateOrderResponse = {
  order_id: string;
  amount: number;
  currency: string;
  key_id: string;
  plan: string;
  period_days: number;
};

export type VerifyPaymentResponse = {
  success: boolean;
  plan?: string;
  subscription_ends_at?: string | null;
  already_applied?: boolean;
  payment_id?: string;
};

export async function createOrder(accessToken: string): Promise<CreateOrderResponse> {
  const res = await fetch(`${SETU_URL}/api/create-order`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: "{}",
  });
  return parseResponse<CreateOrderResponse>(res);
}

export async function verifyPayment(
  accessToken: string,
  payload: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
  }
): Promise<VerifyPaymentResponse> {
  const res = await fetch(`${SETU_URL}/api/verify-payment`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  return parseResponse<VerifyPaymentResponse>(res);
}

export function formatMoney(paise: number, currency = "INR"): string {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: paise % 100 === 0 ? 0 : 2,
    }).format(paise / 100);
  } catch {
    return `${(paise / 100).toFixed(2)} ${currency}`;
  }
}
