import "server-only";
import { randomUUID } from "node:crypto";
import { escapeHtml } from "@/lib/inquiry/email";
import { CONTENT_GROUPS, REVIEW_RECIPIENT, type ContentGroupId } from "./groups";

/**
 * Sends the client's content review (the edited English text) by email, with
 * the full set attached as a JSON file.
 *
 * Channels, tried in this order; the first that works sends it:
 *
 *   Resend      RESEND_API_KEY and CONTENT_REVIEW_FROM_EMAIL (or INQUIRY_FROM_EMAIL,
 *               the contact form's sender). Recipient: CONTENT_REVIEW_TO_EMAIL,
 *               default deepak@ownit24.com.
 *   Relay       CONTENT_REVIEW_RELAY_TOKEN: ownit24.com sends it from its own
 *               mailbox (its app/api/relay/coalliancex route, which holds the same
 *               secret as COALLIANCEX_RELAY_TOKEN and always mails deepak@ownit24.com).
 *               Posted with `Authorization: Bearer <token>` as JSON
 *               { subject, html, replyTo?, filename, file }. CONTENT_REVIEW_RELAY_URL
 *               overrides the address (default DEFAULT_RELAY_URL), e.g. for local tests.
 *
 * With neither, development logs it and succeeds; production answers
 * "unconfigured", and the page offers the file to download and email by hand.
 */

export type ReviewFile = {
  site: "coalliancex.com";
  language: "en";
  exported: string;
  from: { name: string; email: string | null };
  message: string | null;
  changes: { key: string; page: string; field: string; was: string; now: string }[];
  notes: Partial<Record<ContentGroupId, string>>;
};

export type ReviewDelivery = { status: "sent"; via: string } | { status: "logged" } | { status: "unconfigured" } | { status: "failed" };

const TIMEOUT_MS = 15_000;

function env(name: string) {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

const pageTitle = (id: string) => CONTENT_GROUPS.find((g) => g.id === id)?.title ?? id;
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export function fileName(at: Date) {
  return `coalliancex-content-${at.toISOString().slice(0, 10)}.json`;
}

function render(file: ReviewFile) {
  const { changes, notes, from, message } = file;
  const noteList = Object.entries(notes).filter(([, t]) => t?.trim()) as [string, string][];
  const summary = `${plural(changes.length, "text change", "text changes")}${noteList.length ? ` and ${plural(noteList.length, "note", "notes")}` : ""}`;
  const subject = `Coalliancex website text: ${summary} from ${from.name}`.replace(/\s+/g, " ");

  const font = "Helvetica,Arial,sans-serif";
  const cell = `padding:10px 12px;border-top:1px solid #e3eae8;vertical-align:top;font:14px/1.5 ${font};color:#0f2a2a;`;
  const shown = changes.slice(0, 150);
  const html = `<!doctype html><html><body style="margin:0;background:#f3f6f5;">
<div style="max-width:760px;margin:0 auto;padding:28px 20px;font:15px/1.55 ${font};color:#0f2a2a;">
<p style="margin:0 0 4px;font:600 12px/1.4 ${font};letter-spacing:.16em;text-transform:uppercase;color:#4a7a12;">Coalliancex · website text</p>
<h1 style="margin:0 0 10px;font:700 22px/1.25 ${font};">${escapeHtml(from.name)} sent ${escapeHtml(summary)}</h1>
<p style="margin:0 0 18px;color:#4f5e5a;">${from.email ? `Reply to this email to answer ${escapeHtml(from.email)}. ` : ""}The full set is attached as <b>${escapeHtml(fileName(new Date(file.exported)))}</b>.</p>
${message ? `<div style="margin:0 0 20px;padding:14px 16px;background:#fff;border-left:4px solid #8dc63f;white-space:pre-wrap;">${escapeHtml(message)}</div>` : ""}
${
  shown.length
    ? `<table role="presentation" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;background:#fff;">${shown
        .map(
          (c) => `<tr><td style="${cell}width:32%;color:#4f5e5a;font-size:13px;">${escapeHtml(c.page)}<br>${escapeHtml(c.field)}</td>
<td style="${cell}"><div style="color:#7a8784;text-decoration:line-through;white-space:pre-wrap;">${escapeHtml(c.was)}</div><div style="margin-top:6px;white-space:pre-wrap;">${escapeHtml(c.now)}</div></td></tr>`,
        )
        .join("")}</table>`
    : ""
}
${changes.length > shown.length ? `<p style="color:#4f5e5a;">And ${changes.length - shown.length} more in the attached file.</p>` : ""}
${
  noteList.length
    ? `<h2 style="margin:26px 0 8px;font:700 17px/1.3 ${font};">Notes</h2>${noteList
        .map(([g, t]) => `<p style="margin:0 0 10px;white-space:pre-wrap;"><b>${escapeHtml(pageTitle(g))}:</b> ${escapeHtml(t)}</p>`)
        .join("")}`
    : ""
}
</div></body></html>`;

  const text = [
    `${from.name} sent ${summary}.`,
    from.email ? `Reply to: ${from.email}` : "",
    message ? `\nMessage:\n${message}` : "",
    "",
    ...changes.flatMap((c) => [`${c.page} › ${c.field}`, `Was: ${c.was}`, `Now: ${c.now}`, ""]),
    ...noteList.map(([g, t]) => `Note on ${pageTitle(g)}: ${t}`),
  ]
    .filter((l, i, all) => l !== "" || all[i - 1] !== "")
    .join("\n");

  return { subject, html, text };
}

async function viaResend(file: ReviewFile, json: string): Promise<boolean | null> {
  const apiKey = env("RESEND_API_KEY");
  const from = env("CONTENT_REVIEW_FROM_EMAIL") ?? env("INQUIRY_FROM_EMAIL");
  if (!apiKey || !from) return null;
  const to = (env("CONTENT_REVIEW_TO_EMAIL") ?? REVIEW_RECIPIENT).split(",").map((s) => s.trim()).filter(Boolean);
  const { subject, html, text } = render(file);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", "Idempotency-Key": randomUUID() },
    body: JSON.stringify({
      from,
      to,
      ...(file.from.email ? { reply_to: file.from.email } : {}),
      subject,
      html,
      text,
      attachments: [{ filename: fileName(new Date(file.exported)), content: Buffer.from(json, "utf8").toString("base64") }],
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return true;
}

const DEFAULT_RELAY_URL = "https://ownit24.com/api/relay/coalliancex";

async function viaRelay(file: ReviewFile, json: string): Promise<boolean | null> {
  const token = env("CONTENT_REVIEW_RELAY_TOKEN");
  if (!token) return null;
  const url = env("CONTENT_REVIEW_RELAY_URL") ?? DEFAULT_RELAY_URL;
  const { subject, html } = render(file);
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      subject,
      html,
      ...(file.from.email ? { replyTo: file.from.email } : {}),
      filename: fileName(new Date(file.exported)),
      file: json,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Relay responded ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return true;
}

export async function deliverReview(file: ReviewFile): Promise<ReviewDelivery> {
  const json = JSON.stringify(file, null, 2);
  const channels: [string, (f: ReviewFile, j: string) => Promise<boolean | null>][] = [
    ["email", viaResend],
    ["relay", viaRelay],
  ];
  let configured = false;
  for (const [name, send] of channels) {
    try {
      const sent = await send(file, json);
      if (sent === null) continue;
      configured = true;
      if (sent) return { status: "sent", via: name };
    } catch (error) {
      configured = true;
      console.error(`[content-review] ${name} failed:`, error instanceof Error ? error.message : error);
    }
  }
  if (configured) return { status: "failed" };
  if (process.env.NODE_ENV === "production") {
    console.error("[content-review] No delivery channel configured; the page offers the file instead.");
    return { status: "unconfigured" };
  }
  console.info("[content-review] No delivery channel configured (development). Subject:", render(file).subject, `\n${json.slice(0, 2000)}`);
  return { status: "logged" };
}
