"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

function ScrollReset({ offset }: { offset: number }) {
  const pathname = usePathname();
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) return;
    const hash = window.location.hash;
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    // Honour #anchors (e.g. /contact#inquiry); otherwise start new pages at the top.
    if (target) lenis.scrollTo(target, { immediate: true, force: true, offset });
    else lenis.scrollTo(0, { immediate: true, force: true });
  }, [pathname, lenis, offset]);
  return null;
}

/**
 * Inertia scrolling. Lenis honours prefers-reduced-motion by default
 * (smoothing off, programmatic scrolls instant).
 *
 * `anchorOffset` is added to every #anchor jump. Lenis already honours the
 * target's `scroll-margin-top`: Freight's sections carry the header's height
 * as scroll margin, so the Freight layout passes 0; the default -80 is for
 * Classic, whose sections have none.
 */
export function SmoothScroll({ children, anchorOffset = -80 }: { children: ReactNode; anchorOffset?: number }) {
  return (
    <ReactLenis
      root
      options={{ lerp: 0.085, smoothWheel: true, anchors: { offset: anchorOffset }, stopInertiaOnNavigate: true }}
    >
      <ScrollReset offset={anchorOffset} />
      {children}
    </ReactLenis>
  );
}
