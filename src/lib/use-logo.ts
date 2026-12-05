"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_LOGO, LOGO_COOKIE, LOGO_EVENT, isLogoId, type LogoId } from "./logo-choice";

const AGE = 60 * 60 * 24 * 180;

function subscribe(onChange: () => void) {
  window.addEventListener(LOGO_EVENT, onChange);
  return () => window.removeEventListener(LOGO_EVENT, onChange);
}

function read(): LogoId {
  const shown = document.documentElement.getAttribute("data-logo");
  return isLogoId(shown) ? shown : DEFAULT_LOGO;
}

/** The logo the page shows (`<html data-logo>`, set before paint by logoScript). */
export function useLogo() {
  return useSyncExternalStore(subscribe, read, () => DEFAULT_LOGO);
}

/** Shows a logo at once everywhere on the page and saves it. The current logo is the default, so it clears the cookie. */
export function setLogo(id: LogoId) {
  const root = document.documentElement;
  if (id === DEFAULT_LOGO) {
    root.removeAttribute("data-logo");
    document.cookie = `${LOGO_COOKIE}=; path=/; max-age=0; samesite=lax`;
  } else {
    root.setAttribute("data-logo", id);
    document.cookie = `${LOGO_COOKIE}=${id}; path=/; max-age=${AGE}; samesite=lax`;
  }
  window.dispatchEvent(new Event(LOGO_EVENT));
}
