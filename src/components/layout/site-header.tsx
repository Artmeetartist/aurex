"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useId, useState } from "react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { Close, Menu } from "@/components/ui/icons";
import { MegaDim, MegaPanel, MenuThumb, NAV_PHOTOS, TRADE_PHOTOS, useMega, type MegaItem } from "@/components/nav/mega";
import type { TradeId } from "@/content/types";
import { localeMeta, locales, type Locale } from "@/i18n/config";
import { ThemeMenu, type ThemeMenuLabels } from "@/components/freight/theme-menu";
import { cn } from "@/lib/cn";
import { contactHref, href, navRoutes, type RouteKey } from "@/lib/routes";
import { LanguageSwitcher, rememberLocale, useLocalizedPath } from "./language-switcher";

/** The Trade section's lines and Coalliancex Green, for its mega menu panel and the phone menu. */
export type TradeMenuData = {
  label: string;
  hubHref: string;
  allLabel: string;
  items: { id: TradeId; name: string; title: string; href: string }[];
  green: { eyebrow: string; title: string; href: string };
};

type HeaderLabels = {
  labels: Record<RouteKey, string>;
  cta: string;
  menu: string;
  close: string;
  language: string;
  primaryLabel: string;
  /** The theme menu's copy (design and colour theme). */
  theme: ThemeMenuLabels;
  trade: TradeMenuData;
  /** Each page's title and description (content.meta.pages), for the mega menu panels. */
  pages: Record<RouteKey, { title: string; description: string }>;
  /** The panels' link to each section ("Read more"). */
  readMore: string;
};

const EASE = [0.16, 1, 0.3, 1] as const;

function MobileLanguages({ locale, onPick }: { locale: Locale; onPick: () => void }) {
  const localized = useLocalizedPath();
  return (
    <div className="flex flex-wrap gap-2">
      {locales.map((l) => (
        <Link
          key={l}
          href={localized(l)}
          hrefLang={localeMeta[l].htmlLang}
          onClick={() => {
            rememberLocale(l);
            onPick();
          }}
          className={cn(
            "inline-flex h-11 items-center rounded-[4px] px-4 text-[0.875rem] font-medium",
            l === locale ? "bg-ink text-ivory" : "bg-ivory-300 text-ink hover:bg-ivory-200",
          )}
        >
          {localeMeta[l].native}
        </Link>
      ))}
    </div>
  );
}

export function SiteHeader({ locale, nav }: { locale: Locale; nav: HeaderLabels }) {
  const pathname = usePathname() ?? "";
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 480 && y > prev + 2 && !open);
    if (y < prev - 2) setHidden(false);
  });

  // Close the mobile menu when the route changes (derived during render, no effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (route: RouteKey) => pathname === href(locale, route) || pathname.startsWith(`${href(locale, route)}/`);

  // The corporate mega menu (src/components/nav/mega.tsx), light like the bar.
  const mega = useMega();
  const megaId = useId();
  const tiles = [
    ...nav.trade.items.map((t) => ({ id: t.id, name: t.name, title: t.title, href: t.href })),
    { id: "green" as const, name: nav.trade.green.eyebrow, title: nav.trade.green.title, href: nav.trade.green.href },
  ];
  const items: MegaItem[] = navRoutes.map((route) => ({
    route,
    label: nav.labels[route],
    href: href(locale, route),
    description: nav.pages[route].description,
    caption: nav.pages[route].title,
    ...(route === "trade" ? { tiles, allLabel: nav.trade.allLabel } : {}),
  }));
  const megaLabels = { readMore: nav.readMore, cta: nav.cta, ctaHref: contactHref(locale) };

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.6, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50"
      >
        {/* A light bar in every state; a hairline and a soft shadow once the page runs under it or a panel opens. */}
        <div
          className={cn(
            "absolute inset-0 border-b bg-ivory transition-[border-color,box-shadow] duration-500",
            (scrolled || mega.open) && !open ? "border-ink/10 shadow-[0_14px_36px_-26px_rgb(0_0_0/0.45)]" : "border-transparent",
          )}
        />
        <div className="container-x relative flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href={href(locale, "home")} aria-label="Coalliancex" className="relative z-10 shrink-0 text-ink [--logo-accent:var(--color-gold-ink)]">
            <BrandLogo current={<Logo />} height={30} maxWidth={196} />
          </Link>

          <nav aria-label={nav.primaryLabel} className="hidden min-w-0 flex-1 justify-center xl:flex">
            <ul className="flex h-11 items-center gap-0.5 2xl:gap-1.5">
              {items.map((item) => {
                const active = isActive(item.route);
                const shown = mega.open === item.route;
                const panelId = `${megaId}-${item.route}`;
                return (
                  <li key={item.route} className="flex items-center" {...mega.hover(item.route)}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => mega.hide()}
                      className={cn(
                        "relative inline-flex h-11 items-center whitespace-nowrap px-2 text-[0.875rem] transition-colors duration-300 2xl:px-3",
                        "before:absolute before:inset-x-2 before:bottom-2 before:h-px before:origin-left before:bg-gold-ink before:transition-transform before:duration-300 before:content-[''] 2xl:before:inset-x-3",
                        active || shown ? "text-ink before:scale-x-100" : "text-ink/75 before:scale-x-0 hover:text-ink hover:before:scale-x-100",
                        item.tiles && "pr-1 2xl:pr-1.5",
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
                        aria-label={`${item.label}: ${nav.menu}`}
                        onClick={() => mega.toggle(item.route)}
                        className="mr-1 inline-flex h-11 w-6 items-center justify-center text-ink/70 transition-colors duration-300 hover:text-ink focus-visible:outline-2 focus-visible:outline-gold-ink"
                      >
                        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden className={cn("transition-transform duration-300", shown && "rotate-180")}>
                          <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    )}
                    <MegaPanel
                      id={panelId}
                      item={item}
                      labels={megaLabels}
                      look="classic"
                      open={shown}
                      instant={mega.instant}
                      onNavigate={() => mega.hide()}
                    />
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="relative z-10 flex shrink-0 items-center gap-2.5">
            <ThemeMenu design="classic" labels={nav.theme} homeHref={href(locale, "home")} />
            <Suspense>
              <LanguageSwitcher locale={locale} label={nav.language} className="hidden xl:block" />
            </Suspense>
            <ButtonLink href={contactHref(locale)} variant="ink" className="hidden sm:inline-flex">
              {nav.cta}
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? nav.close : nav.menu}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] bg-ink text-ivory transition-colors hover:bg-ink-700 xl:hidden"
            >
              {open ? <Close /> : <Menu />}
            </button>
          </div>
        </div>
        <MegaDim open={mega.open !== null} look="classic" onClose={() => mega.hide()} />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={nav.menu}
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col bg-ivory pt-[calc(var(--header-h)+2rem)] xl:hidden"
          >
            <nav aria-label={nav.primaryLabel} className="container-x flex-1 overflow-y-auto">
              <ul>
                {(["home", ...navRoutes, "contact"] as RouteKey[]).map((route, i) => (
                  <motion.li
                    key={route}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.04 }}
                  >
                    <Link
                      href={route === "contact" ? contactHref(locale) : href(locale, route)}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-4 py-2.5 font-serif text-[2rem] leading-tight tracking-[-0.015em] text-ink [font-variation-settings:'opsz'_48]"
                    >
                      <MenuThumb photo={NAV_PHOTOS[route]} className="size-11 rounded-[4px]" />
                      <span className="min-w-0 [overflow-wrap:anywhere]">{nav.labels[route]}</span>
                    </Link>
                    {route === "trade" && (
                      <ul className="-mt-1 mb-4 grid grid-cols-1 gap-1 pl-[3.75rem] sm:grid-cols-2">
                        {tiles.map((item) => (
                          <li key={item.id}>
                            <Link
                              href={item.href}
                              onClick={() => setOpen(false)}
                              className="flex min-h-11 items-center gap-3 text-[1rem] text-ink/70 hover:text-ink"
                            >
                              <MenuThumb photo={TRADE_PHOTOS[item.id]} className="size-8 rounded-[3px]" />
                              {item.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.li>
                ))}
              </ul>
              <div className="mt-8 pb-10">
                <p className="mb-4 text-[1rem] text-stone">{nav.language}</p>
                <Suspense>
                  <MobileLanguages locale={locale} onPick={() => setOpen(false)} />
                </Suspense>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
