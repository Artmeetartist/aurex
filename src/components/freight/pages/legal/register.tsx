import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * A register inside a legal document (the operator's details, the cookie list
 * on phones): label and value rows on the soft tone, ruled. A row whose value
 * is not yet confirmed shows the content model's `pending` text as a dashed
 * "to be published" stamp, never a placeholder value.
 */
export function FxRegister({ rows, pending, className }: { rows: { label: string; value: ReactNode | null }[]; pending: string; className?: string }) {
  return (
    <dl className={cn("rounded-[14px] bg-fx-soft px-5 py-1.5 md:px-7", className)}>
      {rows.map((row, i) => (
        <div
          key={row.label}
          className={cn(
            "grid gap-1.5 py-4 sm:grid-cols-[minmax(0,12rem)_minmax(0,1fr)] sm:items-baseline sm:gap-6",
            i > 0 && "border-t border-fx-line",
          )}
        >
          <dt className="fx-label text-[0.75rem] text-fx-mute">{row.label}</dt>
          <dd className="min-w-0 text-[1rem] leading-relaxed text-fx-ink [overflow-wrap:anywhere]">
            {row.value ?? (
              <span className="inline-flex items-center gap-2 rounded-[6px] border border-dashed border-fx-mute/45 px-2.5 py-1 text-[0.875rem] text-fx-mute">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-fx-mute/60" />
                {pending}
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** A cookie name, set as code on the paper tone. */
export function FxCookieName({ children }: { children: ReactNode }) {
  return <code className="rounded-[4px] bg-fx-paper px-1.5 py-0.5 font-mono text-[0.875rem] text-fx-ink">{children}</code>;
}

/**
 * The cookie register: a stacked register per cookie on phones, a table from
 * `md` up, both on the soft tone. `caption` names the table for screen readers.
 */
export function FxCookieTable<Col extends string>({
  caption,
  columns,
  rows,
}: {
  caption: string;
  /** `fit`: the column keeps its content on one line (names, durations); the others share the rest. */
  columns: { key: Col; label: string; fit?: boolean }[];
  rows: { id: string; cells: Record<Col, ReactNode> }[];
}) {
  const [head, ...rest] = columns;
  return (
    <>
      <div className="space-y-3 md:hidden">
        {rows.map((row) => (
          <FxRegister key={row.id} pending="" rows={columns.map((c) => ({ label: c.label, value: row.cells[c.key] }))} />
        ))}
      </div>
      <div className="hidden overflow-x-auto rounded-[14px] bg-fx-soft md:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-fx-line">
              {columns.map((c) => (
                <th
                  key={c.key}
                  scope="col"
                  className={cn("fx-label px-5 pb-3.5 pt-5 align-bottom text-[0.75rem] text-fx-mute first:pl-6 last:pr-6", c.fit ? "w-px whitespace-nowrap" : "min-w-[8rem]")}
                >
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="align-top [&+&]:border-t [&+&]:border-fx-line">
                <th scope="row" className={cn("py-5 pl-6 pr-5 text-left font-normal", head.fit && "whitespace-nowrap")}>
                  {row.cells[head.key]}
                </th>
                {rest.map((c) => (
                  <td key={c.key} className={cn("px-5 py-5 text-[0.9375rem] leading-relaxed text-fx-ink last:pr-6", c.fit && "whitespace-nowrap")}>
                    {row.cells[c.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
