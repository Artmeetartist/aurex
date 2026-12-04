"use client";

import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { photos } from "@/content/media";
import type { TradeId } from "@/content/types";
import { cn } from "@/lib/cn";
import type { RouteKey } from "@/lib/routes";

/**
 * The corporate mega menu shared by both designs' headers (Freight nav.tsx,
 * Classic site-header.tsx). Each primary link opens a full-width panel under
 * the header: the section's name and description, two calls to action (the
 * page, and the conversation every page leads to) and a photograph; Trade
 * shows each trade line and Coalliancex Green as a photo tile.
 *
 * Photography: the site's own stills and cargo photos, plus the free Unsplash
 * photos already in src/content/media.ts (Unsplash License). The panels are
 * `hidden` until opened, so none of their images load before then.
 *
 * Opening: a mouse opens a panel after a short hover (so sweeping across the
 * bar does not flash panels) and, once one is open, moving to the next item
 * swaps it at once, with no second entrance. Keyboard and touch use the
 * Trade caret (the only panel with links of its own); the other panels repeat
 * their link, so they are a mouse preview. Escape, a click outside, a new page
 * or scrolling close the panel.
 */

export type NavPhoto = { src: string; alt?: string; contain?: boolean };

/** One photograph per section (header panels and the phone menu). */
export const NAV_PHOTOS: Partial<Record<RouteKey, NavPhoto>> = {
  home: { src: "/media/hero/poster.webp" },
  about: { src: "/media/photos/still-portland.webp" },
  trade: { src: "/media/photos/still-land.webp" },
  sustainability: { src: photos.sustainability.src },
  portfolio: { src: photos.property.src },
  presence: { src: "/media/photos/still-connected.webp" },
  partnerships: { src: "/media/photos/still-sea.webp" },
  contact: { src: "/media/photos/still-air.webp" },
};

/** The cargo photographed for each trade line, on white (shown whole, never cropped). */
export const TRADE_PHOTOS: Record<TradeId | "green", NavPhoto> = {
  food: { src: "/media/freight/cargo-food.jpg", contain: true },
  medical: { src: "/media/freight/cargo-medical.jpg", contain: true },
  electronics: { src: "/media/freight/cargo-electronics.jpg", contain: true },
  larp: { src: "/media/larp/chainmail-set.webp", contain: true },
  green: { src: "/media/freight/cargo-green.jpg", contain: true },
};

export type MegaTile = { id: TradeId | "green"; name: string; title: string; href: string };

export type MegaItem = {
  route: RouteKey;
  label: string;
  href: string;
  /** The page's one-line description (content.meta.pages[route].description). */
  description: string;
  /** The page's title (content.meta.pages[route].title), the photo's caption. */
  caption: string;
  /** Trade: its lines and Coalliancex Green. */
  tiles?: MegaTile[];
  /** Trade: the label of its overview link ("All trade lines"). */
  allLabel?: string;
};

export type MegaLabels = { readMore: string; cta: string; ctaHref: string };

const OPEN_DELAY = 120;
const CLOSE_DELAY = 180;

/** Hover intent, keyboard and dismissal for one header's panels. */
export function useMega() {
  const [open, setOpen] = useState<RouteKey | null>(null);
  const [instant, setInstant] = useState(false);
  const timer = useRef(0);
  const current = useRef<RouteKey | null>(null);
  const pathname = usePathname() ?? "";

  useEffect(() => {
    current.current = open;
  }, [open]);

  const cancel = useCallback(() => window.clearTimeout(timer.current), []);

  const show = useCallback(
    (key: RouteKey, delay = 0) => {
      cancel();
      const go = () => {
        setInstant(current.current !== null && current.current !== key);
        setOpen(key);
      };
      // Already browsing the panels: swap at once.
      if (delay === 0 || current.current !== null) go();
      else timer.current = window.setTimeout(go, delay);
    },
    [cancel],
  );

  const hide = useCallback(
    (delay = 0) => {
      cancel();
      if (delay === 0) setOpen(null);
      else timer.current = window.setTimeout(() => setOpen(null), delay);
    },
    [cancel],
  );

  const toggle = useCallback((key: RouteKey) => (current.current === key ? hide() : show(key)), [hide, show]);

  // A new page closes the panel (derived during render, no effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(null);
  }

  useEffect(() => {
    if (open === null) return;
    const start = window.scrollY;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const trigger = document.querySelector<HTMLElement>(`[data-mega-trigger="${open}"]`);
      if (trigger && document.activeElement?.closest("[data-mega-panel]")) trigger.focus();
      setOpen(null);
    };
    const onScroll = () => Math.abs(window.scrollY - start) > 48 && setOpen(null);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  useEffect(() => cancel, [cancel]);

  /** Mouse-only hover handlers for an item (touch and pen taps follow the link). */
  const hover = (key: RouteKey) => ({
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && show(key, OPEN_DELAY),
    onPointerLeave: (e: React.PointerEvent) => e.pointerType === "mouse" && hide(CLOSE_DELAY),
  });

  return { open, instant, show, hide, toggle, hover };
}

/** Each design dresses the panel in its own materials (Freight --fx tokens, Classic ink and lime). */
const LOOKS = {
  freight: {
    panel: "border-t border-fx-line bg-fx-paper text-fx-ink shadow-[0_40px_60px_-40px_color-mix(in_oklab,var(--fx-ink)_45%,transparent)]",
    container: "fx-container",
    title: "fx-wide text-[clamp(1.5rem,2vw,2rem)] leading-[1.05] text-fx-ink",
    text: "text-fx-mute",
    primary: "fx-pill fx-pill-brand",
    secondary: "fx-pill fx-pill-line text-fx-ink",
    tileBox: "rounded-[10px] bg-white ring-1 ring-fx-line",
    tileName: "fx-label text-[0.75rem] text-fx-ink",
    tileText: "text-fx-mute",
    tileArrow: "text-fx-brand",
    photo: "rounded-[12px]",
    focus: "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fx-brand",
    dim: "bg-fx-ink-2/25",
    // The Freight header itself is the panel's containing block (the container is not positioned).
    place: "inset-x-0",
    dimTop: "top-[4.5rem]",
  },
  classic: {
    panel: "border-t border-white/10 bg-ink-950 text-ivory shadow-[0_40px_60px_-30px_rgb(0_0_0/0.6)]",
    container: "container-x",
    title: "font-serif text-[clamp(1.75rem,2.4vw,2.5rem)] leading-[1.05] tracking-[-0.015em] text-ivory [font-variation-settings:'opsz'_48]",
    text: "text-ivory/70",
    primary:
      "inline-flex min-h-11 items-center gap-3 rounded-[4px] bg-gold px-5 text-[1rem] font-medium text-ink transition-colors duration-300 hover:bg-[color-mix(in_oklab,var(--color-gold),white_18%)]",
    secondary:
      "inline-flex min-h-11 items-center gap-3 rounded-[4px] bg-ink-700 px-5 text-[1rem] font-medium text-ivory transition-colors duration-300 hover:bg-ink-600",
    tileBox: "rounded-[4px] bg-white",
    tileName: "text-[0.9375rem] font-medium text-ivory",
    tileText: "text-ivory/60",
    tileArrow: "text-gold",
    photo: "rounded-[4px]",
    focus: "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
    dim: "bg-black/40",
    // The Classic header's container is positioned and centred: span the viewport from its centre.
    place: "left-1/2 w-screen -translate-x-1/2",
    dimTop: "top-[var(--header-h)]",
  },
} as const;

export type MegaLook = keyof typeof LOOKS;

/**
 * The full-width panel of one item. Render it inside the item's <li>, so the
 * keyboard reaches its links right after the trigger; it is positioned against
 * the header (the header must be the nearest positioned or transformed box).
 */
export function MegaPanel({
  id,
  item,
  labels,
  look,
  open,
  instant,
  onNavigate,
}: {
  id?: string;
  item: MegaItem;
  labels: MegaLabels;
  look: MegaLook;
  open: boolean;
  instant: boolean;
  onNavigate: () => void;
}) {
  const l = LOOKS[look];
  const photo = NAV_PHOTOS[item.route];
  const overview = item.tiles ? (item.allLabel ?? labels.readMore) : labels.readMore;

  return (
    <div
      id={id}
      data-mega-panel={item.route}
      hidden={!open}
      className={cn(
        "absolute top-full z-[1] max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain",
        l.place,
        // Entrance from an already-visible state: a short drop and fade. Swapping between panels is instant.
        "transition-[opacity,translate] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] starting:-translate-y-1.5 starting:opacity-0 motion-reduce:transition-none",
        instant && "transition-none",
        l.panel,
      )}
      data-lenis-prevent
    >
      <div className={cn(l.container, "grid grid-cols-12 gap-x-10 gap-y-6 py-8 2xl:py-10")}>
        <div className="col-span-4 flex min-w-0 flex-col">
          <p className={l.title}>{item.label}</p>
          <p className={cn("mt-4 max-w-[30rem] text-[0.9875rem] leading-relaxed", l.text)}>{item.description}</p>
          <div className="mt-auto flex flex-wrap gap-3 pt-7">
            <Link href={item.href} onClick={onNavigate} className={cn(l.primary, l.focus)}>
              {overview}
              <ArrowRight size={14} weight="bold" aria-hidden />
            </Link>
            <Link href={labels.ctaHref} onClick={onNavigate} className={cn(l.secondary, l.focus)}>
              {labels.cta}
            </Link>
          </div>
        </div>

        <div className="col-span-8 min-w-0">
          {item.tiles ? (
            <ul className="grid grid-cols-5 gap-3">
              {item.tiles.map((t) => (
                <li key={t.id} className="min-w-0">
                  <Link href={t.href} onClick={onNavigate} className={cn("group/tile block rounded-[12px]", l.focus)}>
                    <span className={cn("relative block aspect-[4/3] overflow-hidden", l.tileBox)}>
                      <Image
                        src={TRADE_PHOTOS[t.id].src}
                        alt=""
                        fill
                        sizes="(min-width: 1536px) 180px, 140px"
                        className="object-contain p-2 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/tile:scale-[1.06] motion-reduce:transition-none"
                      />
                    </span>
                    <span className={cn("mt-3 flex items-center gap-1.5", l.tileName)}>
                      <span className="min-w-0 [overflow-wrap:anywhere]">{t.name}</span>
                      <ArrowUpRight
                        size={12}
                        weight="bold"
                        aria-hidden
                        className={cn("shrink-0 transition-transform duration-200 group-hover/tile:-translate-y-0.5 group-hover/tile:translate-x-0.5", l.tileArrow)}
                      />
                    </span>
                    <span className={cn("mt-1 line-clamp-2 block text-[0.8125rem] leading-snug", l.tileText)}>{t.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : photo ? (
            <Link
              href={item.href}
              onClick={onNavigate}
              tabIndex={-1}
              aria-hidden
              className={cn("group/photo relative block aspect-[2.7/1] overflow-hidden", l.photo)}
            >
              <Image
                src={photo.src}
                alt=""
                fill
                sizes="(min-width: 1280px) 60vw, 100vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/photo:scale-[1.03] motion-reduce:transition-none"
              />
              {/* A dark foot under the caption only: the photo stays clean above it. */}
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute bottom-5 left-6 right-6 text-[clamp(1.05rem,1.4vw,1.35rem)] font-medium leading-snug text-white">{item.caption}</span>
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/** The page under an open panel, dimmed; a click there closes the panel. */
export function MegaDim({ open, look, onClose }: { open: boolean; look: MegaLook; onClose: () => void }) {
  return (
    <div
      aria-hidden
      hidden={!open}
      onPointerDown={onClose}
      className={cn(
        // Fixed, whether the header (when it carries a transform) or the viewport is its containing block.
        "fixed inset-x-0 -z-[1] h-[100dvh] transition-opacity duration-200 starting:opacity-0 motion-reduce:transition-none",
        LOOKS[look].dimTop,
        LOOKS[look].dim,
      )}
    />
  );
}

/** A small rounded photo for the phone menus. */
export function MenuThumb({ photo, className, children }: { photo?: NavPhoto; className?: string; children?: ReactNode }) {
  if (!photo) return null;
  return (
    <span aria-hidden className={cn("relative block shrink-0 overflow-hidden", photo.contain && "bg-white", className)}>
      <Image src={photo.src} alt="" fill sizes="64px" className={photo.contain ? "object-contain p-1" : "object-cover"} />
      {children}
    </span>
  );
}
