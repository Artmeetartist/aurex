import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { THEME_IMAGES, themeImageVar, type ThemeImageId } from "../theme-media";

/**
 * A picture that can change with the colour theme (see theme-media.ts): it is
 * painted from the CSS variable `--fx-img-<id>`, so only the active theme's
 * file is downloaded and the markup is identical in every theme (no hydration
 * mismatch). Decorative by default (aria-hidden); pass `label` to make it an
 * image with an accessible name.
 *
 * Sizing: by default the box keeps the picture's aspect ratio at the width you
 * give it (`className="w-full"`). `fill` instead covers its positioned parent.
 * `fit` is contain (default) or cover; `position` is any background-position.
 * Studio shots on white take `className="fx-multiply"` to drop the white.
 * `silhouette` paints the picture's shape in the current text colour instead
 * (a cut-out's shadow: `silhouette className="text-fx-ink-2/40"`).
 */
export function FxThemeImage({
  image,
  label,
  fill = false,
  fit = "contain",
  position = "center",
  silhouette = false,
  className,
  style,
}: {
  image: ThemeImageId;
  label?: string;
  fill?: boolean;
  silhouette?: boolean;
  fit?: "contain" | "cover";
  position?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const { width, height } = THEME_IMAGES[image];
  const picture = `var(${themeImageVar(image)})`;
  const paint: CSSProperties = silhouette
    ? {
        backgroundColor: "currentColor",
        maskImage: picture,
        WebkitMaskImage: picture,
        maskSize: fit,
        WebkitMaskSize: fit,
        maskPosition: position,
        WebkitMaskPosition: position,
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
      }
    : { backgroundImage: picture, backgroundSize: fit, backgroundPosition: position };
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("fx-theme-image", fill && "absolute inset-0", className)}
      style={{
        ...paint,
        ...(fill ? {} : { aspectRatio: `${width} / ${height}` }),
        ...style,
      }}
    />
  );
}
