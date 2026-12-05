"use client";

import { ArrowSquareOut, DownloadSimple, EnvelopeSimple, MagnifyingGlass, PaperPlaneTilt, X } from "@phosphor-icons/react";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CONTENT_GROUPS,
  LIVE_PREVIEW_HASH,
  LIVE_PREVIEW_STORE,
  REVIEW_LIMITS,
  REVIEW_RECIPIENT,
  REVIEW_STORE,
  type ContentGroupId,
  type ContentRow,
  type ReviewDraft,
} from "@/lib/content-review/groups";
import { cn } from "@/lib/cn";

/**
 * The content review editor: every line of the site's English copy, page by
 * page, in one calm column. The reviewer's work stays in this browser
 * (localStorage) as they type; "Preview" opens the real page in one shared
 * tab, where src/components/content-preview shows the edits in place and
 * redraws them as they type here. "Send to Deepak" emails the edits as a JSON
 * file (/api/content-review); if that cannot be done, the file is offered for
 * download, to email by hand.
 */

const PREVIEW_TAB = "cx-site-preview";
const EMPTY: ReviewDraft = { edits: {}, notes: {} };

type Group = (typeof CONTENT_GROUPS)[number];
type SendState =
  | { step: "form"; error?: string }
  | { step: "sending" }
  | { step: "sent"; changes: number; notes: number }
  | { step: "fallback"; reason: string };

function readDraft(): ReviewDraft {
  try {
    const raw = localStorage.getItem(REVIEW_STORE);
    if (!raw) return EMPTY;
    const d = JSON.parse(raw) as Partial<ReviewDraft>;
    return {
      edits: d.edits && typeof d.edits === "object" ? d.edits : {},
      notes: d.notes && typeof d.notes === "object" ? d.notes : {},
      name: typeof d.name === "string" ? d.name : undefined,
      email: typeof d.email === "string" ? d.email : undefined,
      sent: d.sent,
    };
  } catch {
    return EMPTY;
  }
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export function ContentEditor({ rows }: { rows: ContentRow[] }) {
  const [draft, setDraft] = useState<ReviewDraft>(EMPTY);
  const [loaded, setLoaded] = useState(false);
  const [query, setQuery] = useState("");
  const [onlyChanged, setOnlyChanged] = useState(false);
  const [send, setSend] = useState<SendState>({ step: "form" });
  const dialog = useRef<HTMLDialogElement>(null);

  const original = useMemo(() => new Map(rows.map((r) => [r.k, r])), [rows]);

  // Load the saved draft after hydration (the server renders the original text).
  useEffect(() => {
    let live = true;
    queueMicrotask(() => {
      if (!live) return;
      setDraft(readDraft());
      setLoaded(true);
    });
    return () => {
      live = false;
    };
  }, []);

  // Keep the draft, and the live preview's [was, now] pairs, a moment after each change.
  useEffect(() => {
    if (!loaded) return;
    const t = window.setTimeout(() => {
      const edits = Object.fromEntries(Object.entries(draft.edits).filter(([k, v]) => original.get(k) && original.get(k)!.t !== v));
      const pairs = Object.entries(edits).map(([k, v]) => [original.get(k)!.t, v]);
      try {
        localStorage.setItem(REVIEW_STORE, JSON.stringify({ ...draft, edits }));
        localStorage.setItem(LIVE_PREVIEW_STORE, JSON.stringify({ v: 1, e: pairs }));
      } catch {}
    }, 250);
    return () => window.clearTimeout(t);
  }, [draft, loaded, original]);

  const setLine = useCallback((k: string, v: string) => {
    setDraft((d) => {
      const edits = { ...d.edits };
      if (v === original.get(k)?.t) delete edits[k];
      else edits[k] = v.slice(0, REVIEW_LIMITS.line);
      return { ...d, edits };
    });
  }, [original]);

  const setNote = useCallback((g: ContentGroupId, v: string) => {
    setDraft((d) => ({ ...d, notes: { ...d.notes, [g]: v.slice(0, REVIEW_LIMITS.note) } }));
  }, []);

  const changed = useMemo(() => rows.filter((r) => r.k in draft.edits && draft.edits[r.k] !== r.t), [rows, draft.edits]);
  const noteCount = useMemo(() => Object.values(draft.notes).filter((n) => n?.trim()).length, [draft.notes]);
  const perGroup = useMemo(() => {
    const m: Partial<Record<ContentGroupId, number>> = {};
    for (const r of changed) m[r.g] = (m[r.g] ?? 0) + 1;
    return m;
  }, [changed]);

  const q = query.trim().toLowerCase();
  const visible = useCallback(
    (r: ContentRow) => {
      const v = draft.edits[r.k] ?? r.t;
      if (onlyChanged && v === r.t) return false;
      return !q || `${v} ${r.t} ${r.l}`.toLowerCase().includes(q);
    },
    [draft.edits, onlyChanged, q],
  );

  const groups = useMemo(
    () =>
      CONTENT_GROUPS.map((g) => {
        const all = rows.filter((r) => r.g === g.id);
        const shown = all.filter(visible);
        const note = draft.notes[g.id] ?? "";
        const showNote = !q && (!onlyChanged || !!note.trim());
        return { g, all, shown, note, hidden: !shown.length && !showNote, showNote };
      }).filter((x) => x.all.length),
    [rows, visible, draft.notes, q, onlyChanged],
  );
  const nothing = groups.every((x) => x.hidden);
  const firstChanged = CONTENT_GROUPS.find((g) => perGroup[g.id]);

  // The file Deepak receives, also offered for download when sending is not possible.
  const fileData = useCallback(
    () =>
      JSON.stringify(
        {
          site: "coalliancex.com",
          language: "en",
          exported: new Date().toISOString(),
          from: { name: draft.name?.trim() || null, email: draft.email?.trim() || null },
          changes: changed.map((r) => ({
            key: r.k,
            page: CONTENT_GROUPS.find((g) => g.id === r.g)?.title ?? r.g,
            field: r.l,
            was: r.t,
            now: draft.edits[r.k],
          })),
          notes: Object.fromEntries(Object.entries(draft.notes).filter(([, t]) => t?.trim())),
        },
        null,
        2,
      ),
    [changed, draft],
  );
  const download = useCallback(() => {
    const url = URL.createObjectURL(new Blob([fileData()], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `coalliancex-content-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.append(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  }, [fileData]);

  const openSend = () => {
    setSend({ step: "form" });
    dialog.current?.showModal();
  };

  async function submit(form: HTMLFormElement) {
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    setDraft((d) => ({ ...d, name, email }));
    if (!name) return setSend({ step: "form", error: "Please add your name, so Deepak knows who sent it." });
    if (!changed.length && !noteCount && !message) return setSend({ step: "form", error: "There is nothing to send yet: change some text or add a note first." });
    setSend({ step: "sending" });
    try {
      const res = await fetch("/api/content-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          website: String(data.get("website") ?? ""),
          edits: Object.fromEntries(changed.map((r) => [r.k, draft.edits[r.k]])),
          notes: draft.notes,
        }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; changes?: number; notes?: number; error?: string };
      if (res.ok && body.ok) {
        const sent = { at: new Date().toISOString(), changes: body.changes ?? changed.length };
        setDraft((d) => ({ ...d, sent }));
        return setSend({ step: "sent", changes: body.changes ?? changed.length, notes: body.notes ?? noteCount });
      }
      if (body.error === "email") return setSend({ step: "form", error: "That email address does not look right. Check it, or leave it empty." });
      if (res.status === 429) return setSend({ step: "fallback", reason: "Too many sends in a short time." });
      setSend({ step: "fallback", reason: res.status === 503 ? "Sending by email is not switched on yet." : "The email could not be sent just now." });
    } catch {
      setSend({ step: "fallback", reason: "The connection dropped." });
    }
  }

  const mailto = `mailto:${REVIEW_RECIPIENT}?subject=${encodeURIComponent(`Coalliancex website text: ${plural(changed.length, "change", "changes")}`)}&body=${encodeURIComponent(
    `Hi Deepak,\n\nMy changes to the Coalliancex website text are in the attached file (${plural(changed.length, "changed line", "changed lines")}${noteCount ? `, ${plural(noteCount, "note", "notes")}` : ""}).\n\n`,
  )}`;

  return (
    <div id="editor" className="cx-editor scroll-mt-[4.5rem] border-t border-fx-line bg-fx-soft pb-28">
      {/* Tool bar: sticks under the site header (lower while the header shows; see .cx-editor-bar in globals.css). */}
      <div className="cx-editor-bar sticky top-0 z-[40] border-b border-fx-line bg-fx-paper/95 backdrop-blur-sm">
        <div className="fx-container flex flex-wrap items-center gap-x-4 gap-y-2.5 py-3">
          <label className="relative min-w-0 flex-[1_1_10rem] sm:flex-[1_1_16rem]">
            <span className="sr-only">Search the text</span>
            <MagnifyingGlass size={18} aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-fx-mute" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the text"
              className="h-11 w-full rounded-[6px] bg-fx-soft pl-10 pr-3 text-[1rem] text-fx-ink ring-1 ring-fx-line placeholder:text-fx-mute focus:outline-none focus-visible:ring-2 focus-visible:ring-fx-brand"
            />
          </label>
          <label className="inline-flex h-11 cursor-pointer items-center gap-2 text-[0.9375rem]">
            <input type="checkbox" checked={onlyChanged} onChange={(e) => setOnlyChanged(e.target.checked)} className="size-[1.125rem] accent-[var(--fx-brand)]" />
            Changed only
          </label>
          <p className="m-0 text-[0.9375rem] tabular-nums text-fx-mute max-sm:sr-only" aria-live="polite">
            <b className="font-semibold text-fx-ink">{changed.length}</b> changed{noteCount ? `, ${plural(noteCount, "note", "notes")}` : ""}
          </p>
          <div className="ml-auto flex flex-wrap gap-2">
            <a
              href={`${(firstChanged ?? CONTENT_GROUPS[0]).path}${LIVE_PREVIEW_HASH}`}
              target={PREVIEW_TAB}
              className="fx-pill fx-pill-line text-fx-brand"
            >
              Preview
              <ArrowSquareOut size={15} weight="bold" aria-hidden />
            </a>
            <button type="button" onClick={openSend} className="fx-pill fx-pill-accent">
              Send to Deepak
              <PaperPlaneTilt size={15} weight="bold" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      <div className="fx-container grid gap-x-12 gap-y-6 pt-8 lg:grid-cols-[15.5rem_minmax(0,1fr)]">
        <nav aria-label="Pages of the website" className="lg:pt-1">
          <ul className="cx-editor-nav m-0 flex list-none flex-wrap gap-1.5 p-0 lg:sticky lg:flex-col lg:gap-0.5">
            {groups.map(({ g }) => (
              <li key={g.id}>
                <a
                  href={`#page-${g.id}`}
                  className="flex min-h-10 items-center justify-between gap-3 rounded-[6px] bg-fx-paper px-3 py-1.5 text-[0.9375rem] leading-snug text-fx-ink ring-1 ring-fx-line transition-colors duration-200 hover:bg-fx-paper/60 lg:bg-transparent lg:ring-0 lg:hover:bg-fx-paper"
                >
                  <span>{g.title}</span>
                  {perGroup[g.id] ? <span className="shrink-0 text-[0.8125rem] font-semibold tabular-nums text-fx-accent-ink">{perGroup[g.id]}</span> : null}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0">
          {draft.sent && (
            <p className="mb-6 rounded-[10px] bg-fx-paper px-4 py-3 text-[0.9375rem] text-fx-mute ring-1 ring-fx-line">
              Last sent to Deepak on {new Date(draft.sent.at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })} ({plural(draft.sent.changes, "change", "changes")}). Each send includes all your changes so far.
            </p>
          )}
          {groups.map(({ g, all, shown, note, hidden, showNote }) => (
            <GroupSection
              key={g.id}
              group={g}
              total={all.length}
              changedCount={perGroup[g.id] ?? 0}
              rows={shown}
              edits={draft.edits}
              note={note}
              hidden={hidden}
              showNote={showNote}
              onLine={setLine}
              onNote={setNote}
            />
          ))}
          {nothing && <p className="py-16 text-[1.0625rem] text-fx-mute">{onlyChanged && !q ? "No changes yet." : "Nothing matches the search."}</p>}
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="send-title"
        className="m-auto max-h-[calc(100dvh-2rem)] w-[min(36rem,calc(100vw-2rem))] max-w-none overflow-y-auto overscroll-contain rounded-[14px] bg-fx-paper p-0 text-fx-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.5)] backdrop:bg-fx-ink-2/60"
        data-lenis-prevent
      >
        <div className="relative p-6 sm:p-8">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="absolute right-3 top-3 grid size-11 place-items-center rounded-full ring-1 ring-fx-line transition-colors duration-200 hover:bg-fx-soft"
          >
            <X size={18} weight="bold" aria-hidden />
            <span className="sr-only">Close</span>
          </button>
          <h2 id="send-title" className="fx-wide pr-12 text-[1.625rem] leading-[1.1]">
            {send.step === "sent" ? "Sent to Deepak" : send.step === "fallback" ? "Send it by email instead" : "Send your changes to Deepak"}
          </h2>

          {send.step === "sent" ? (
            <>
              <p className="mt-4 text-[1rem] leading-relaxed">
                Deepak has your {plural(send.changes, "changed line", "changed lines")}
                {send.notes ? ` and ${plural(send.notes, "note", "notes")}` : ""} by email, as a file. Thank you.
              </p>
              <p className="mt-3 text-[0.9375rem] text-fx-mute">Your changes stay on this page in this browser. You can keep editing and send again: each send includes everything so far.</p>
              <div className="mt-7 flex flex-wrap gap-2">
                <button type="button" onClick={() => dialog.current?.close()} className="fx-pill fx-pill-brand">
                  Done
                </button>
                <button type="button" onClick={download} className="fx-pill fx-pill-line text-fx-brand">
                  Keep a copy
                  <DownloadSimple size={15} weight="bold" aria-hidden />
                </button>
              </div>
            </>
          ) : send.step === "fallback" ? (
            <>
              <p className="mt-4 text-[1rem] leading-relaxed">
                {send.reason} Your changes are safe on this page. Download them as a file and email it to{" "}
                <a href={mailto} className="font-semibold text-fx-brand underline underline-offset-2">
                  {REVIEW_RECIPIENT}
                </a>
                .
              </p>
              <ol className="mt-5 list-decimal space-y-1.5 pl-5 text-[0.9375rem] marker:font-semibold">
                <li>Download the file.</li>
                <li>Open the email, attach the file and send it.</li>
              </ol>
              <div className="mt-7 flex flex-wrap gap-2">
                <button type="button" onClick={download} className="fx-pill fx-pill-brand">
                  Download the file
                  <DownloadSimple size={15} weight="bold" aria-hidden />
                </button>
                <a href={mailto} className="fx-pill fx-pill-line text-fx-brand">
                  Open the email
                  <EnvelopeSimple size={15} weight="bold" aria-hidden />
                </a>
              </div>
            </>
          ) : (
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                void submit(e.currentTarget);
              }}
            >
              <p className="mt-4 text-[1rem] leading-relaxed">
                {changed.length || noteCount
                  ? `You are sending ${plural(changed.length, "changed line", "changed lines")}${noteCount ? ` and ${plural(noteCount, "note", "notes")}` : ""}. Deepak gets them by email, with a file we use to update the website.`
                  : "You have not changed any text yet. You can still send a message."}
              </p>
              <div className="mt-6 grid gap-4">
                <Field label="Your name" htmlFor="cr-name">
                  <input id="cr-name" name="name" autoComplete="name" required defaultValue={draft.name ?? ""} maxLength={REVIEW_LIMITS.name} className={inputCls} />
                </Field>
                <Field label="Your email" hint="Optional, so Deepak can reply" htmlFor="cr-email">
                  <input id="cr-email" name="email" type="email" autoComplete="email" defaultValue={draft.email ?? ""} maxLength={REVIEW_LIMITS.email} className={inputCls} />
                </Field>
                <Field label="Message" hint="Optional" htmlFor="cr-message">
                  <textarea id="cr-message" name="message" rows={3} maxLength={REVIEW_LIMITS.message} className={cn(inputCls, "min-h-24 py-2.5 [field-sizing:content]")} />
                </Field>
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] size-px opacity-0" />
              </div>
              {send.step === "form" && send.error && (
                <p role="alert" className="mt-4 text-[0.9375rem] font-semibold text-[#9a3412]">
                  {send.error}
                </p>
              )}
              <div className="mt-7 flex flex-wrap items-center gap-2">
                <button type="submit" disabled={send.step === "sending"} className="fx-pill fx-pill-accent disabled:opacity-60">
                  {send.step === "sending" ? "Sending…" : "Send"}
                  <PaperPlaneTilt size={15} weight="bold" aria-hidden />
                </button>
                <button type="button" onClick={download} className="fx-pill fx-pill-line text-fx-brand">
                  Download a copy
                  <DownloadSimple size={15} weight="bold" aria-hidden />
                </button>
              </div>
            </form>
          )}
        </div>
      </dialog>
    </div>
  );
}

const inputCls =
  "block h-12 w-full rounded-[6px] bg-fx-soft px-3 text-[1rem] text-fx-ink ring-1 ring-fx-line focus:outline-none focus-visible:ring-2 focus-visible:ring-fx-brand";

function Field({ label, hint, htmlFor, children }: { label: string; hint?: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline justify-between gap-3 text-[0.9375rem] font-semibold">
        {label}
        {hint && <span className="text-[0.8125rem] font-normal text-fx-mute">{hint}</span>}
      </label>
      {children}
    </div>
  );
}

const GroupSection = memo(function GroupSection({
  group,
  total,
  changedCount,
  rows,
  edits,
  note,
  hidden,
  showNote,
  onLine,
  onNote,
}: {
  group: Group;
  total: number;
  changedCount: number;
  rows: ContentRow[];
  edits: Record<string, string>;
  note: string;
  hidden: boolean;
  showNote: boolean;
  onLine: (k: string, v: string) => void;
  onNote: (g: ContentGroupId, v: string) => void;
}) {
  return (
    <section id={`page-${group.id}`} aria-labelledby={`page-${group.id}-title`} hidden={hidden} className="mb-14 scroll-mt-[10rem]">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div>
          <h2 id={`page-${group.id}-title`} className="fx-wide text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.08]">
            {group.title}
          </h2>
          <p className="mt-1.5 text-[0.9375rem] text-fx-mute">
            {plural(total, "line", "lines")} of text{changedCount ? `, ${changedCount} changed` : ""}
          </p>
        </div>
        <a href={`${group.path}${LIVE_PREVIEW_HASH}`} target={PREVIEW_TAB} className="fx-pill fx-pill-brand">
          Preview this page
          <ArrowSquareOut size={15} weight="bold" aria-hidden />
        </a>
      </div>
      <div className="grid gap-2.5">
        {rows.map((r) => (
          <Line key={r.k} row={r} value={edits[r.k] ?? r.t} onChange={onLine} />
        ))}
        {showNote && (
          <div className="rounded-[10px] border border-dashed border-fx-grey bg-fx-paper px-4 py-3.5">
            <label htmlFor={`note-${group.id}`} className="mb-2 flex justify-between gap-3 text-[0.9375rem] font-semibold">
              Notes on this page <span className="text-[0.8125rem] font-normal text-fx-mute">Optional</span>
            </label>
            <textarea
              id={`note-${group.id}`}
              value={note}
              onChange={(e) => onNote(group.id, e.target.value)}
              rows={3}
              placeholder="Anything else: a section to remove, a photo to change, a fact to check…"
              className="block min-h-24 w-full resize-y rounded-[6px] bg-fx-soft px-3 py-2.5 text-[1rem] leading-normal ring-1 ring-fx-line [field-sizing:content] placeholder:text-fx-mute focus:outline-none focus-visible:ring-2 focus-visible:ring-fx-brand"
            />
          </div>
        )}
      </div>
    </section>
  );
});

const Line = memo(function Line({ row, value, onChange }: { row: ContentRow; value: string; onChange: (k: string, v: string) => void }) {
  const on = value !== row.t;
  const id = `line-${row.k.replace(/[^A-Za-z0-9_-]/g, "_")}`;
  return (
    <div
      className={cn(
        "rounded-[10px] bg-fx-paper px-4 py-3.5 ring-1 ring-fx-line transition-[box-shadow,background-color] duration-200",
        on && "cx-line-on bg-[color-mix(in_oklab,var(--fx-accent)_9%,var(--fx-paper))] shadow-[inset_4px_0_0_var(--fx-accent)] ring-[color-mix(in_oklab,var(--fx-accent)_70%,var(--fx-ink))]",
      )}
    >
      <label htmlFor={id} className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-[0.9375rem] font-semibold">
        <span>{row.l}</span>
        <small className="text-[0.75rem] font-normal text-fx-mute [overflow-wrap:anywhere]">{row.k}</small>
      </label>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(row.k, e.target.value)}
        rows={Math.min(10, Math.max(1, Math.ceil(value.length / 80) + (value.match(/\n/g)?.length ?? 0)))}
        className="block min-h-11 w-full resize-y rounded-[6px] bg-fx-soft px-3 py-2.5 text-[1rem] leading-normal text-fx-ink ring-1 ring-fx-line [field-sizing:content] focus:outline-none focus-visible:ring-2 focus-visible:ring-fx-brand"
      />
      {on && (
        <div className="mt-2.5 flex items-start justify-between gap-3 text-[0.875rem] text-fx-mute">
          <span className="min-w-0">
            Was: <q className="[quotes:none]">{row.t}</q>
          </span>
          <button
            type="button"
            onClick={() => onChange(row.k, row.t)}
            className="h-9 shrink-0 rounded-[6px] px-3 text-[0.8125rem] font-semibold text-fx-brand ring-1 ring-fx-line transition-colors duration-200 hover:bg-fx-soft active:scale-[0.97]"
          >
            Undo
          </button>
        </div>
      )}
    </div>
  );
});
