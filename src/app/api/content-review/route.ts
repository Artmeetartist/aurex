import { CONTENT_GROUPS, REVIEW_LIMITS, type ContentGroupId } from "@/lib/content-review/groups";
import { deliverReview, type ReviewFile } from "@/lib/content-review/deliver";
import { getContentRows } from "@/lib/content-review/rows";
import { clientIp, createRateLimiter } from "@/lib/inquiry/rate-limit";

/**
 * POST /api/content-review — the content review page sends the client's edits
 * here, and they are emailed (src/lib/content-review/deliver.ts).
 *
 * Body (JSON): { name, email?, message?, edits: { [contentKey]: newText }, notes: { [pageId]: text } }
 * Only keys of the site's real copy are kept, and "was", page and field come
 * from the site itself, so the file is always true to the current text.
 *
 *   200 { ok: true, changes, notes }
 *   400 { error: "bad_request" | "name" | "email" | "empty" }
 *   403 cross-site · 413 too large · 415 not JSON · 429 rate limited
 *   502 { error: "delivery_failed" } · 503 { error: "unavailable" } (no channel configured)
 */

const limiter = createRateLimiter({ limit: 6, windowMs: 10 * 60_000 });
const json = (body: unknown, status = 200, headers?: HeadersInit) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return json({ error: "forbidden" }, 403);
  const limited = limiter.check(clientIp(request.headers));
  if (!limited.ok) return json({ error: "rate_limited" }, 429, { "Retry-After": String(limited.retryAfter) });
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) return json({ error: "unsupported_media_type" }, 415);
  if (Number(request.headers.get("content-length") ?? 0) > REVIEW_LIMITS.body) return json({ error: "payload_too_large" }, 413);

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > REVIEW_LIMITS.body) return json({ error: "payload_too_large" }, 413);
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ error: "bad_request" }, 400);
  }

  // Honeypot: acknowledge without sending.
  if (str(body.website, 200)) return json({ ok: true, changes: 0, notes: 0 });

  const name = str(body.name, REVIEW_LIMITS.name).replace(/\s+/g, " ").trim();
  const email = str(body.email, REVIEW_LIMITS.email).trim();
  const message = str(body.message, REVIEW_LIMITS.message).trim();
  if (!name) return json({ error: "name" }, 400);
  if (email && !EMAIL.test(email)) return json({ error: "email" }, 400);

  const edits = body.edits && typeof body.edits === "object" && !Array.isArray(body.edits) ? (body.edits as Record<string, unknown>) : {};
  const rawNotes = body.notes && typeof body.notes === "object" && !Array.isArray(body.notes) ? (body.notes as Record<string, unknown>) : {};

  const rows = await getContentRows();
  const changes: ReviewFile["changes"] = [];
  for (const row of rows) {
    const now = edits[row.k];
    if (typeof now !== "string" || now === row.t) continue;
    changes.push({
      key: row.k,
      page: CONTENT_GROUPS.find((g) => g.id === row.g)?.title ?? row.g,
      field: row.l,
      was: row.t,
      now: now.slice(0, REVIEW_LIMITS.line),
    });
  }
  const notes: Partial<Record<ContentGroupId, string>> = {};
  for (const g of CONTENT_GROUPS) {
    const text = str(rawNotes[g.id], REVIEW_LIMITS.note).trim();
    if (text) notes[g.id] = text;
  }
  if (!changes.length && !Object.keys(notes).length && !message) return json({ error: "empty" }, 400);

  const file: ReviewFile = {
    site: "coalliancex.com",
    language: "en",
    exported: new Date().toISOString(),
    from: { name, email: email || null },
    message: message || null,
    changes,
    notes,
  };

  const result = await deliverReview(file);
  switch (result.status) {
    case "sent":
    case "logged":
      return json({ ok: true, changes: changes.length, notes: Object.keys(notes).length });
    case "unconfigured":
      return json({ error: "unavailable" }, 503);
    case "failed":
      return json({ error: "delivery_failed" }, 502);
  }
}
