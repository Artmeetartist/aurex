/**
 * Surface-aware class sets for the inquiry form.
 * "dark" sits on ink surfaces, "light" on ivory (deep teal for focus and links, for AA contrast).
 * Option tiles are tone steps with no outline; only the text controls keep a border.
 * Focus colours are marked important: the form's dark panel can sit inside an
 * ivory section, whose global focus colour (deep teal) would vanish on ink.
 */
export type Surface = "dark" | "light";

export const tones = {
  dark: {
    text: "text-ivory",
    muted: "text-ivory/85",
    faint: "text-ivory/75",
    label: "text-ivory/90",
    control:
      "border-white/25 bg-white/[0.04] text-ivory placeholder:text-ivory/60 hover:border-white/40 focus:border-gold",
    controlInvalid: "border-[#e8a292]/80 hover:border-[#e8a292]",
    focus: "focus-visible:outline-gold!",
    error: "text-[#f0ab9c]",
    alert: "bg-[#f0ab9c]/[0.12] text-[#f5c1b5]",
    option: "bg-ink-700 hover:bg-ink-600",
    optionChecked: "bg-ivory",
    optionText: "text-ivory",
    optionTextChecked: "text-ink",
    optionMuted: "text-ivory/85",
    optionMutedChecked: "text-ink/85",
    optionInvalid: "ring-2 ring-inset ring-[#e8a292]/80",
    radio: "border-white/50 bg-transparent checked:border-ink checked:bg-ink",
    radioDot: "bg-ivory",
    checkbox: "border-white/50 bg-white/[0.04] checked:border-gold checked:bg-gold hover:border-white/70",
    checkboxMark: "text-ink",
    link: "text-ivory underline decoration-white/50 underline-offset-4 hover:decoration-ivory",
    success: "bg-ink-700 text-ivory",
  },
  light: {
    text: "text-ink",
    muted: "text-ink/85",
    faint: "text-ink/75",
    label: "text-ink/90",
    control:
      "border-ink/25 bg-white/60 text-ink placeholder:text-ink/65 hover:border-ink/40 focus:border-gold-ink",
    controlInvalid: "border-[#9f3a2c]/70 hover:border-[#9f3a2c]",
    focus: "focus-visible:outline-gold-ink!",
    error: "text-[#9f3a2c]",
    alert: "bg-[#9f3a2c]/[0.08] text-[#8a2f22]",
    option: "bg-ivory-200 hover:bg-ivory-300",
    optionChecked: "bg-ink",
    optionText: "text-ink",
    optionTextChecked: "text-ivory",
    optionMuted: "text-ink/85",
    optionMutedChecked: "text-ivory/85",
    optionInvalid: "ring-2 ring-inset ring-[#9f3a2c]/70",
    radio: "border-ink/45 bg-transparent checked:border-ivory checked:bg-ivory",
    radioDot: "bg-ink",
    checkbox: "border-ink/40 bg-white/60 checked:border-ink checked:bg-ink hover:border-ink/60",
    checkboxMark: "text-ivory",
    link: "text-gold-ink underline decoration-gold-ink/50 underline-offset-4 hover:decoration-gold-ink",
    success: "bg-ivory-200 text-gold-ink",
  },
} satisfies Record<Surface, Record<string, string>>;

export type Tone = (typeof tones)[Surface];
