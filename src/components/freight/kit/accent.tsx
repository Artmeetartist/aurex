import { Fragment } from "react";
import { cn } from "@/lib/cn";
import { bindsNext } from "./fit";

/** Lower-cases a word and drops punctuation, so "strategic," matches "strategic". */
export function cleanWord(word: string) {
  return word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}

/**
 * A title with its accent words in the accent colour. `accent` lists words of
 * `text` (from the content model's `accent` arrays; case and punctuation are
 * ignored). The colour is the tone-aware `--fx-on-accent`: the large-text
 * accent ink on paper and soft, the bright accent on dark tones. Only use it
 * for large text (titles), since the cobalt accent ink is 3.8:1 on white.
 *
 * A one-letter word (Polish "w", "z", "i", "o", French "à") is joined to the
 * next word with a no-break space, so it never ends a line on its own. A
 * hyphenated word ("real-world", "Midden-Oosten") never breaks at its hyphen:
 * the kit's fitted titles already size themselves to the whole word.
 */
export function FxAccent({ text, accent = [], className }: { text: string; accent?: string[]; className?: string }) {
  const set = new Set(accent.map(cleanWord));
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          {set.has(cleanWord(w)) ? (
            <span className={cn("text-fx-on-accent", w.includes("-") && "whitespace-nowrap", className)}>{w}</span>
          ) : w.includes("-") ? (
            <span className="whitespace-nowrap">{w}</span>
          ) : (
            w
          )}
          {i < words.length - 1 && (bindsNext(words, i) ? " " : " ")}
        </Fragment>
      ))}
    </>
  );
}
