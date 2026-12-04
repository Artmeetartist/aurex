"use client";

import { ArrowRight, ArrowUpRight, CaretDown, Globe, List, X } from "@phosphor-icons/react/dist/ssr";
import { useLenis } from "lenis/react";
import { useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { LogoMark } from "@/components/brand/logo";
import { rememberLocale, useLocalizedPath } from "@/components/layout/language-switcher";
import { GreenLoop, tradeIcons } from "@/components/trade/trade-icons";
import type { TradeId } from "@/content/types";
import { localeMeta, locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";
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
  /** Primary links in order; the one whose `trade` is true opens the Trade menu instead. */
  links: (LinkItem & { trade?: boolean })[];
  trade: FxTradeMenu;
  cta: LinkItem & { short: string };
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
 * The site header, on every page: logo, the primary links (Trade opens a menu
 * of the four trade lines and Coalliancex Green), the language switcher and
 * one brand action to the contact page, plus the theme menu. It slides away while the reader
 * scrolls down and returns as soon as they scroll up. Below xl the links live
 * in a full-screen menu (a native modal dialog, so focus, Escape and the inert
 * page come for free).
 */
export function FxNav({ locale, homeHref, label, links, trade, cta, menuLabel, closeLabel, languageLabel, theme }: FxNavProps) {
  const pathname = usePathname() ?? "";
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
            <LogoMark className="h-7 w-7" />
            <span className="fx-wide text-[1rem] tracking-[0.02em] xl:text-[0.9375rem] 2xl:text-[1rem]">Coalliancex</span>
          </Link>
          <nav aria-label={label} className="hidden xl:block">
            <ul className="flex items-center gap-4 2xl:gap-7">
              {links.map((l) =>
                l.trade ? (
                  <TradeMenu key={l.href} data={trade} active={isCurrent(pathname, l.href)} />
                ) : (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={isCurrent(pathname, l.href) ? "page" : undefined}
                      className={cn(
                        "fx-label relative inline-flex min-h-11 items-center whitespace-nowrap text-[0.6875rem] transition-colors duration-200 hover:text-fx-brand 2xl:text-[0.75rem]",
                        // The current page carries an accent rule under its label.
                        "after:absolute after:inset-x-0 after:bottom-2 after:h-[2px] after:origin-left after:bg-fx-accent after:transition-transform after:duration-300 after:content-['']",
                        isCurrent(pathname, l.href) ? "text-fx-brand after:scale-x-100" : "text-fx-ink after:scale-x-0",
                      )}
                    >
                      {l.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeMenu design="freight" labels={theme} homeHref={homeHref} />
            <Suspense fallback={null}>
              <LanguageMenu locale={locale} label={languageLabel} className="hidden xl:block" />
            </Suspense>
            <Link
              href={cta.href}
              aria-current={isCurrent(pathname, cta.href.split(/[?#]/)[0]) ? "page" : undefined}
              className="fx-pill fx-pill-brand hidden min-[400px]:inline-flex"
            >
              {/* The full label where there is room for it. */}
              <span className="hidden sm:inline xl:hidden 2xl:inline">{cta.label}</span>
              <span className="sm:hidden xl:inline 2xl:hidden">{cta.short}</span>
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
              <LogoMark className="h-7 w-7" />
              <span className="fx-wide text-[1rem] tracking-[0.02em]">Coalliancex</span>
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
                    className="group/m flex min-h-16 items-center justify-between gap-4 py-3 text-[clamp(1.35rem,6vw,2rem)] aria-[current=page]:text-fx-brand"
                  >
                    <span className="fx-wide">{l.label}</span>
                    <ArrowRight size={20} weight="bold" aria-hidden className="shrink-0 text-fx-brand transition-transform duration-200 group-hover/m:translate-x-1" />
                  </Link>
                  {l.trade && (
                    <ul className="-mt-1 grid gap-x-4 pb-4 sm:grid-cols-2">
                      {[...trade.items, { id: "green", name: trade.green.eyebrow, href: trade.green.href }].map((t) => (
                        <li key={t.id}>
                          <Link
                            href={t.href}
                            onClick={close}
                            aria-current={isCurrent(pathname, t.href) ? "page" : undefined}
                            className="flex min-h-11 items-center gap-2 text-[1rem] text-fx-mute hover:text-fx-ink aria-[current=page]:text-fx-brand"
                          >
                            <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-fx-accent" />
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

/** Desktop "Trade" item: opens a panel of the trade lines on hover, click or keyboard. */
function TradeMenu({ data, active }: { data: FxTradeMenu; active: boolean }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLLIElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef(0);
  const pointer = useRef("");
  const panelId = useId();
  const pathname = usePathname() ?? "";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Focus inside the panel would fall to <body> when it hides: hand it back to the toggle.
      if (wrap.current?.contains(document.activeElement)) toggle.current?.focus();
      setOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  // A new page closes the panel.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const show = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hideSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 140);
  };

  return (
    <li
      ref={wrap}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && show()}
      onPointerLeave={(e) => e.pointerType === "mouse" && hideSoon()}
      onBlur={(e) => {
        if (!wrap.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onPointerDown={(e) => {
          pointer.current = e.pointerType;
        }}
        // A mouse has already opened the panel by hovering: its click keeps it open. Keyboard and touch toggle.
        onClick={(e) => {
          const mouse = e.detail > 0 && pointer.current === "mouse";
          setOpen((v) => (mouse ? true : !v));
        }}
        className={cn(
          "fx-label relative inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap text-[0.6875rem] transition-colors duration-200 hover:text-fx-brand 2xl:text-[0.75rem]",
          "after:absolute after:inset-x-0 after:bottom-2 after:h-[2px] after:origin-left after:bg-fx-accent after:transition-transform after:duration-300 after:content-['']",
          active ? "text-fx-brand after:scale-x-100" : "text-fx-ink after:scale-x-0",
        )}
      >
        {data.label}
        <CaretDown size={11} weight="bold" aria-hidden className={cn("transition-transform duration-200", open && "rotate-180")} />
      </button>

      {/* Closed = hidden, so the panel is out of the tab order. */}
      <div id={panelId} hidden={!open} className="absolute left-1/2 top-[calc(100%+0.9rem)] w-[min(50rem,calc(100vw-3rem))] -translate-x-[42%]">
        <div className="fx-pop grid grid-cols-12 gap-2 rounded-[14px] bg-fx-paper p-2 shadow-[0_30px_60px_-30px_color-mix(in_oklab,var(--fx-ink)_55%,transparent)] ring-1 ring-fx-line">
          <ul className="col-span-8 grid grid-cols-2 gap-1.5">
            {data.items.map((item) => {
              const Icon = tradeIcons[item.id];
              const current = isCurrent(pathname, item.href);
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={current ? "page" : undefined}
                    className="group/t flex h-full gap-4 rounded-[10px] p-4 transition-colors duration-200 hover:bg-fx-soft focus-visible:bg-fx-soft aria-[current=page]:bg-fx-soft"
                  >
                    <span className="mt-0.5 text-fx-brand transition-transform duration-300 ease-[var(--ease-out)] group-hover/t:-translate-y-0.5">
                      <Icon size={30} />
                    </span>
                    <span className="min-w-0">
                      <span className="fx-label flex items-center gap-2 text-[0.8125rem] text-fx-ink">
                        {item.name}
                        <ArrowRight size={12} weight="bold" aria-hidden className="text-fx-brand opacity-0 transition-[opacity,translate] duration-200 group-hover/t:translate-x-0.5 group-hover/t:opacity-100" />
                      </span>
                      <span className="mt-1.5 block text-[0.875rem] leading-snug text-fx-mute">{item.title}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="col-span-4 flex flex-col gap-2">
            {/* Coalliancex Green keeps its forest and lime in every theme. */}
            <Link
              href={data.green.href}
              onClick={() => setOpen(false)}
              aria-current={isCurrent(pathname, data.green.href) ? "page" : undefined}
              className="fx-green fx-dark group/g flex flex-1 flex-col rounded-[10px] bg-fx-brand p-5 text-white transition-colors duration-200 hover:bg-fx-brand-hover"
            >
              <span className="text-fx-accent">
                <GreenLoop size={30} />
              </span>
              <span className="fx-label mt-auto pt-6 text-[0.8125rem] text-white">{data.green.eyebrow}</span>
              <span className="mt-1 text-[0.875rem] leading-snug text-fx-mute-dark">{data.green.title}</span>
            </Link>
            <Link
              href={data.hubHref}
              onClick={() => setOpen(false)}
              className="fx-pill fx-pill-brand w-full justify-between"
            >
              {data.allLabel}
              <ArrowUpRight size={13} weight="bold" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </li>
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
        <CaretDown size={10} weight="bold" aria-hidden className={cn("transition-transform duration-200", open && "rotate-180")} />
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
