"use client";

import { preload } from "react-dom";
import { themeImagePreload, type ThemeImageId } from "../theme-media";

/**
 * Preloads the default theme's file of a themed picture (FxThemeImage) at high
 * priority, with the same image-set URLs the CSS asks for: a first-screen
 * picture painted as a CSS background is otherwise found late and fetched at
 * low priority. Render it next to the picture; it draws nothing.
 *
 * It is a client component on purpose. A `preload()` called in a server
 * component becomes a hint in the page's RSC payload, and React applies that
 * hint wherever the payload arrives, including the prefetch of a linked page:
 * every page that links to Contact would then download the Contact truck at
 * high priority. Called here, it runs only where this page actually renders
 * (in the server HTML, and on a client navigation to it).
 */
export function FxThemeImagePreload({ image }: { image: ThemeImageId }) {
  const { href, imageSrcSet } = themeImagePreload(image);
  preload(href, { as: "image", fetchPriority: "high", imageSrcSet });
  return null;
}
