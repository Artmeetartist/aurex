"use client";

import type { SiteContent } from "@/content/types";
import { cn } from "@/lib/cn";
import { inquiryTypes, type InquiryType } from "@/lib/routes";
import type { Tone } from "./styles";

/**
 * Inquiry type as four selectable tiles on a tone step; the chosen one turns
 * over to the opposite tone. Native radios give radio-group semantics, roving
 * focus and arrow-key selection for free; the radio itself is the visible
 * marker, so keyboard focus lands on something that shows its ring.
 */
export function TypeOptions({
  idPrefix,
  legend,
  types,
  value,
  onChange,
  error,
  tone,
}: {
  idPrefix: string;
  legend: string;
  types: SiteContent["inquiry"]["types"];
  value: InquiryType | "";
  onChange: (type: InquiryType) => void;
  error?: string;
  tone: Tone;
}) {
  const errorId = `${idPrefix}-type-error`;
  return (
    <fieldset
      role="radiogroup"
      aria-labelledby={`${idPrefix}-type-legend`}
      aria-describedby={error ? errorId : undefined}
      aria-invalid={error ? true : undefined}
      aria-required
    >
      <legend id={`${idPrefix}-type-legend`} className={cn("mb-3.5 text-[0.875rem] font-medium tracking-[-0.005em]", tone.label)}>
        {legend}
      </legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {inquiryTypes.map((type) => {
          const checked = value === type;
          const id = `${idPrefix}-type-${type}`;
          return (
            <label
              key={type}
              htmlFor={id}
              className={cn(
                "relative flex min-h-[4.75rem] cursor-pointer items-start gap-4 rounded-lg p-4 transition-colors duration-300 sm:p-5",
                checked ? cn(tone.optionChecked, tone.optionTextChecked) : cn(tone.option, tone.optionText),
                error && !checked && tone.optionInvalid,
              )}
            >
              <span className="relative mt-[0.1875rem] grid h-[1.125rem] w-[1.125rem] shrink-0 place-items-center">
                <input
                  id={id}
                  type="radio"
                  name="type"
                  value={type}
                  checked={checked}
                  onChange={() => onChange(type)}
                  aria-labelledby={`${id}-label`}
                  aria-describedby={error ? `${id}-desc ${errorId}` : `${id}-desc`}
                  className={cn(
                    "peer h-[1.125rem] w-[1.125rem] cursor-pointer appearance-none rounded-full border-2 transition-colors duration-300",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current!",
                    tone.radio,
                  )}
                />
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute h-2 w-2 scale-0 rounded-full transition-transform duration-300 ease-[var(--ease-out-expo)] peer-checked:scale-100",
                    tone.radioDot,
                  )}
                />
              </span>
              <span className="min-w-0 flex-1">
                <span id={`${id}-label`} className="block text-[1.0625rem] font-medium tracking-[-0.01em]">
                  {types[type].label}
                </span>
                <span
                  id={`${id}-desc`}
                  className={cn("mt-1 block text-[1rem] leading-snug", checked ? tone.optionMutedChecked : tone.optionMuted)}
                >
                  {types[type].description}
                </span>
              </span>
            </label>
          );
        })}
      </div>
      {error && (
        <p id={errorId} className={cn("t-small mt-2.5", tone.error)}>
          {error}
        </p>
      )}
    </fieldset>
  );
}
