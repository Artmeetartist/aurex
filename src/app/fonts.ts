import { Archivo, Hanken_Grotesk } from "next/font/google";

/** Text and interface: a neutral grotesk with a little more character than the usual defaults. */
export const sans = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-text",
  display: "swap",
});

/**
 * Freight display face: Archivo, a variable grotesk with a width axis. Set wide
 * and heavy (wdth 125, weight 800) by `.fx-wide` for the industrial uppercase
 * headlines; `.fx-label` and `.fx-title` use narrower widths of the same face.
 */
export const wide = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-wide",
  display: "swap",
});
