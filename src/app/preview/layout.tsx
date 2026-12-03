import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/providers/motion-provider";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { sans } from "../fonts";
import { wide } from "./fonts";
import "../globals.css";
import "./freight.css";

/**
 * Root layout for design previews: alternative homepages shown beside the
 * live design through the design switch. Separate from the [locale] tree, so
 * the live design is untouched, and never indexed.
 */
export const metadata: Metadata = {
  title: "Coalliancex design preview",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#f4f5f3",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function PreviewLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`fx ${sans.variable} ${wide.variable}`}>
      <body>
        <MotionProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  );
}
