"use client";

import { ArrowRight, CaretDown, Globe, List, X } from "@phosphor-icons/react/dist/ssr";
import { useLenis } from "lenis/react";
import { useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { LogoMark } from "@/components/brand/logo";
import { rememberLocale, useLocalizedPath } from "@/components/layout/language-switcher";
import { MegaDim, MegaPanel, MenuThumb, NAV_PHOTOS, TRADE_PHOTOS, useMega, type MegaItem } from "@/components/nav/mega";
import type { TradeId } from "@/content/types";
import { localeMeta, locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";
import type { RouteKey } from "@/lib/routes";
import { ThemeMenu, type ThemeMenuLabels } from "./theme-menu";

type LinkItem = { label: string; href: string };

export type FxTradeMenu = {
  label: string;
  hubHref: string;
  allLabel: string;
  items: { id: TradeId; name: string; title: string; href: string }[];
  green: { eyebrow: string; title: string; href: string };
};

export type FxNavProps = {
  locale: Locale;
  homeHref: string;
  /** Accessible name of the primary navigation. */
  label: string;
  /**
   * Primary links in order, each with its page's description and title for
   * the mega menu panel; the one whose `trade` is true also lists the trade lines.
   */
  links: (LinkItem & { route: RouteKey; description: string; caption: string; trade?: boolean })[];
  trade: FxTradeMenu;
  cta: LinkItem & { short: string };
  /** The panels' link to each section ("Read more"). */
  readMore: string;
  menuLabel: string;
  closeLabel: string;
  languageLabel: string;
  /** The theme menu's copy (design, colour theme, home hero). */
  theme: ThemeMenuLabels;
};

/** Is `href` the current page or one of its children? */
function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * The site header, on every page: logo, the primary links, the theme menu, the
 * language switcher and the one call to action, "Start a conversation". From
 * xl each link opens a full-width mega menu panel (src/components/nav/mega.tsx):
 * the section's description, its link and the call to action, with a
 * photograph; Trade shows its lines and Coalliancex Green as photo tiles. The
 * header slides away while the reader scrolls down and returns as soon as they
 * scroll up. Below xl the links live in a full-screen menu with a photo per
 * section (a native modal dialog, so focus, Escape and the inert page come for free).
 */
export function FxNav({ locale, homeHref, label, links, trade, cta, readMore, menuLabel, closeLabel, languageLabel, theme }: FxNavProps) {
  const pathname = usePathname() ?? "";
  const mega = useMega();
  const megaId = useId();
  const tiles = [
    ...trade.items.map((t) => ({ id: t.id, name: t.name, title: t.title, href: t.href })),
    { id: "green" as const, name: trade.green.eyebrow, title: trade.green.title, href: trade.green.href },
  ];
  const items: (MegaItem & { trade?: boolean })[] = links.map((l) => ({
    ...l,
    ...(l.trade ? { tiles, allLabel: trade.allLabel } : {}),
  }));
  const megaLabels = { readMore, cta: cta.label, ctaHref: cta.href };
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [raised, setRaised] = useState(false);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setRaised(y > 8);
    // Hide only after the first stretch, and only on a real downward move.
    if (y > 160 && y - prev > 4) setHidden(true);
    else if (prev - y > 4 || y <= 160) setHidden(false);
  });

  // The home's journey rail sits under the header on phones; tell it where the header is.
  useEffect(() => {
    document.documentElement.dataset.fxHead = hidden ? "hidden" : raised ? "shown" : "top";
  }, [hidden, raised]);

  // A new page closes the menu (derived during render, no effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      lenis?.stop();
    } else if (!open && d.open) {
      d.close();
    }
    if (!open) lenis?.start();
  }, [open, lenis]);

  // The menu exists only below xl. If the window grows past xl while it is open
  // (a tablet turned to landscape), close it: a hidden modal dialog would leave
  // the page inert, with no visible way out for a touch reader.
  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia("(min-width: 80rem)");
    const onChange = () => wide.matches && setOpen(false);
    onChange();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[160] border-b bg-fx-paper transition-[translate,box-shadow,border-color] duration-300 ease-[var(--ease-out)]",
          // Keyboard focus inside the header brings it back, so a focused control is never off screen.
          hidden ? "-translate-y-full focus-within:translate-y-0" : "translate-y-0",
          // No shadow while tucked away, or its edge would show as a line along the top of the screen.
          raised && !hidden ? "border-fx-line shadow-[0_10px_30px_-18px_color-mix(in_oklab,var(--fx-ink)_35%,transparent)]" : "border-transparent",
        )}
      >
        <div className="fx-container flex h-[4.5rem] items-center justify-between gap-4 xl:gap-5">
          <Link
            href={homeHref}
            aria-label="Coalliancex"
            aria-current={pathname === homeHref ? "page" : undefined}
            className="flex shrink-0 items-center gap-2.5 text-fx-ink"
          >
            <BrandLogo
              current={
                <>
                  <LogoMark className="h-7 w-7" />
                  <span className="fx-wide text-[1rem] tracking-[0.02em] xl:text-[0.9375rem] 2xl:text-[1rem]">Coalliancex</span>
                </>
              }
              currentClassName="gap-2.5"
              height={30}
              maxWidth={190}
            />
          </Link>
          {/* Not positioned, nor is anything up to the header: the panels span the header's full width. */}
          <nav aria-label={label} className="hidden min-w-0 xl:block">
            <ul className="flex items-center gap-x-[clamp(0.625rem,0.95vw,1.75rem)]">
              {items.map((item) => {
                const active = isCurrent(pathname, item.href);
                const shown = mega.open === item.route;
                const panelId = `${megaId}-${item.route}`;
                return (
                  <li key={item.href} className="flex items-center" {...mega.hover(item.route)}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => mega.hide()}
                      className={cn(
                        "fx-label relative inline-flex min-h-11 items-center whitespace-nowrap text-[0.6875rem] transition-colors duration-200 hover:text-fx-brand 2xl:text-[0.75rem]",
                        // The current page, and the section whose panel is open, carry an accent rule under the label.
                        "after:absolute after:inset-x-0 after:bottom-2 after:h-[2px] after:origin-left after:bg-fx-accent after:transition-transform after:duration-300 after:content-['']",
                        active || shown ? "text-fx-brand after:scale-x-100" : "text-fx-ink after:scale-x-0",
                      )}
                    >
                      {item.label}
                    </Link>
                    {/* Trade's panel holds links of its own: its caret opens it for the keyboard and touch. */}
                    {item.tiles && (
                      <button
                        type="button"
                        data-mega-trigger={item.route}
                        aria-expanded={shown}
                        aria-controls={panelId}
                        aria-label={`${item.label}: ${menuLabel}`}
                        onClick={() => mega.toggle(item.route)}
                        className="-mr-1.5 ml-0.5 inline-flex h-11 w-6 items-center justify-center text-fx-ink transition-colors duration-200 hover:text-fx-brand focus-visible:outline-2 focus-visible:outline-fx-brand"
                      >
                        <CaretDown size={11} weight="bold" aria-hidden className={cn("transition-transform duration-200", shown && "rotate-180")} />
                      </button>
                    )}
                    <MegaPanel
                      id={panelId}
                      item={item}
                      labels={megaLabels}
                      look="freight"
                      open={shown}
                      instant={mega.instant}
                      onNavigate={() => mega.hide()}
                    />
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeMenu design="freight" labels={theme} homeHref={homeHref} />
            <Suspense fallback={null}>
              <LanguageMenu locale={locale} label={languageLabel} className="hidden xl:block" />
            </Suspense>
            {/* The one call to action, in the accent: the strongest call in the bar. */}
            <Link
              href={cta.href}
              aria-current={isCurrent(pathname, cta.href.split(/[?#]/)[0]) ? "page" : undefined}
              className="fx-pill fx-pill-accent group/cta hidden min-[400px]:inline-flex"
            >
              {/* The full label where there is room for it. */}
              <span className="hidden sm:inline xl:hidden 2xl:inline">{cta.label}</span>
              <span className="sm:hidden xl:inline 2xl:hidden">{cta.short}</span>
              <ArrowRight
                size={14}
                weight="bold"
                aria-hidden
                className="hidden transition-transform duration-200 group-hover/cta:translate-x-0.5 sm:block xl:hidden 2xl:block motion-reduce:transition-none"
              />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={open}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-fx-ink ring-1 ring-fx-line transition-colors duration-200 hover:bg-fx-soft active:scale-[0.97] xl:hidden"
            >
              <List size={20} weight="bold" aria-hidden />
              <span className="sr-only">{menuLabel}</span>
            </button>
          </div>
        </div>
        <MegaDim open={mega.open !== null} look="freight" onClose={() => mega.hide()} />
      </header>

      <dialog
        ref={dialog}
        onClose={close}
        aria-label={label}
        className="fx-menu m-0 h-[100dvh] max-h-none w-full max-w-none bg-fx-paper p-0 text-fx-ink backdrop:bg-fx-ink-2/40 xl:hidden"
      >
        <div className="fx-container flex h-full flex-col">
          <div className="flex h-[4.5rem] shrink-0 items-center justify-between">
            <Link href={homeHref} onClick={close} aria-label="Coalliancex" className="flex items-center gap-2.5">
              <BrandLogo
                current={
                  <>
                    <LogoMark className="h-7 w-7" />
                    <span className="fx-wide text-[1rem] tracking-[0.02em]">Coalliancex</span>
                  </>
                }
                currentClassName="gap-2.5"
                height={30}
                maxWidth={190}
              />
            </Link>
            <button
              type="button"
              onClick={close}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-fx-line transition-colors duration-200 hover:bg-fx-soft active:scale-[0.97]"
            >
              <X size={20} weight="bold" aria-hidden />
              <span className="sr-only">{closeLabel}</span>
            </button>
          </div>
          <nav aria-label={label} className="mt-4 flex-1 overflow-y-auto overscroll-contain" data-lenis-prevent>
            <ul>
              {links.map((l, i) => (
                <li key={l.href} className="fx-menu-item border-b border-fx-line" style={{ "--i": i } as CSSProperties}>
                  <Link
                    href={l.href}
                    onClick={close}
                    aria-current={isCurrent(pathname, l.href) ? "page" : undefined}
                    // Sized so the widest word in any language (nl "Partnerschappen", 13.4em) fits beside the photo from 320px.
                    className="group/m flex min-h-16 items-center gap-4 py-3 text-[clamp(1.05rem,5.25vw,2rem)] aria-[current=page]:text-fx-brand"
                  >
                    <span className="fx-wide min-w-0 flex-1">{l.label}</span>
                    {/* The section's photograph is the row's way in (it stands where an arrow would). */}
                    <MenuThumb
                      photo={NAV_PHOTOS[l.route]}
                      className="size-11 rounded-[8px] ring-1 ring-fx-line transition-transform duration-300 ease-[var(--ease-out)] group-hover/m:scale-105 motion-reduce:transition-none"
                    />
                  </Link>
                  {l.trade && (
                    <ul className="-mt-1 grid gap-x-4 pb-4 sm:grid-cols-2">
                      {tiles.map((t) => (
                        <li key={t.id}>
                          <Link
                            href={t.href}
                            onClick={close}
                            aria-current={isCurrent(pathname, t.href) ? "page" : undefined}
                            className="flex min-h-12 items-center gap-3 text-[1rem] text-fx-mute hover:text-fx-ink aria-[current=page]:text-fx-brand"
                          >
                            <MenuThumb photo={TRADE_PHOTOS[t.id]} className="size-9 rounded-[6px] ring-1 ring-fx-line" />
                            {t.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <div className="fx-menu-item mt-8" style={{ "--i": links.length } as CSSProperties}>
              <p className="fx-label text-[0.75rem] text-fx-mute">{languageLabel}</p>
              <Suspense fallback={null}>
                <MobileLanguages locale={locale} onPick={close} />
              </Suspense>
            </div>
          </nav>
          <div className="shrink-0 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6">
            <Link href={cta.href} onClick={close} className="fx-pill fx-pill-accent w-full justify-center">
              {cta.label}
              <ArrowRight size={15} weight="bold" aria-hidden />
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}

/** Desktop language switcher: a disclosure of plain links (a listbox cannot contain links). */
function LanguageMenu({ locale, label, className }: { locale: Locale; label: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const localized = useLocalizedPath();
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Focus inside the list would fall to <body> when it hides: hand it back to the toggle.
      if (ref.current?.contains(document.activeElement)) toggle.current?.focus();
      setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className={cn("relative", className)}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${label}: ${localeMeta[locale].native}`}
        onClick={() => setOpen((v) => !v)}
        className="fx-label inline-flex h-11 items-center gap-1.5 rounded-[6px] px-2.5 text-[0.75rem] text-fx-ink transition-colors duration-200 hover:bg-fx-soft"
      >
        <Globe size={16} aria-hidden className="text-fx-brand" />
        {locale}
        {/* From xl the bar also holds the six links: the caret goes, as on the theme button. */}
        <CaretDown size={10} weight="bold" aria-hidden className={cn("transition-transform duration-200 xl:hidden", open && "rotate-180")} />
      </button>
      <ul
        id={listId}
        aria-label={label}
        hidden={!open}
        className="fx-pop absolute right-0 top-[calc(100%+0.6rem)] min-w-48 rounded-[12px] bg-fx-paper p-1.5 shadow-[0_24px_48px_-24px_color-mix(in_oklab,var(--fx-ink)_55%,transparent)] ring-1 ring-fx-line"
      >
        {locales.map((l) => (
          <li key={l}>
            <Link
              href={localized(l)}
              hrefLang={localeMeta[l].htmlLang}
              lang={localeMeta[l].htmlLang}
              aria-current={l === locale ? "true" : undefined}
              onClick={() => {
                rememberLocale(l);
                setOpen(false);
              }}
              className={cn(
                "flex min-h-11 items-center justify-between gap-4 rounded-[8px] px-3.5 text-[0.9375rem] transition-colors duration-200",
                l === locale ? "bg-fx-soft text-fx-ink" : "text-fx-mute hover:bg-fx-soft hover:text-fx-ink",
              )}
            >
              <span>{localeMeta[l].native}</span>
              <span className={cn("fx-label text-[0.6875rem]", l === locale ? "text-fx-brand" : "text-fx-mute")}>{l}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Phone menu: the languages as a row of buttons. */
function MobileLanguages({ locale, onPick }: { locale: Locale; onPick: () => void }) {
  const localized = useLocalizedPath();
  return (
    <ul className="mt-3 flex flex-wrap gap-2 pb-6">
      {locales.map((l) => (
        <li key={l}>
          <Link
            href={localized(l)}
            hrefLang={localeMeta[l].htmlLang}
            lang={localeMeta[l].htmlLang}
            aria-current={l === locale ? "true" : undefined}
            onClick={() => {
              rememberLocale(l);
              onPick();
            }}
            className={cn(
              "inline-flex h-11 items-center rounded-[6px] px-4 text-[0.9375rem] font-medium transition-colors duration-200",
              l === locale ? "bg-fx-brand text-white" : "bg-fx-soft text-fx-ink hover:bg-fx-grey",
            )}
          >
            {localeMeta[l].native}
          </Link>
        </li>
      ))}
    </ul>
  );
}
