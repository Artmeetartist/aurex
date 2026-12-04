import { Source_Serif_4 } from "next/font/google";

/**
 * Classic's display face: Source Serif at its display optical size. Headlines
 * are set roman, never as accent italics. Declared here, apart from
 * src/app/fonts.ts, so only the Classic layout preloads it: the Freight site
 * no longer uses a serif and never downloads it.
 */
export const serif = Source_Serif_4({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  variable: "--font-display",
  display: "swap",
});
