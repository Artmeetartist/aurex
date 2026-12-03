import { Archivo } from "next/font/google";

/**
 * Freight preview display face: Archivo, a variable grotesk with a width axis.
 * Set wide and heavy (wdth 125, weight 800) for the industrial uppercase headlines.
 */
export const wide = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-wide",
  display: "swap",
});
