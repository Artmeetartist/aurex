"use client";

import Image, { type ImageLoader } from "next/image";
import { useState } from "react";
import type { Photo } from "@/content/media";
import { cn } from "@/lib/cn";

/** Unsplash resizes on its own CDN, so the remote photo skips the Next.js optimiser. */
const unsplashLoader: ImageLoader = ({ src, width, quality }) => `${src}?auto=format&fit=crop&w=${width}&q=${quality ?? 72}`;

/**
 * A registry photograph (content/media.ts) toned to the active theme: the
 * local fallback paints at once, the remote photo fades in over it once
 * loaded (and is dropped if it cannot be reached), and the whole picture takes
 * the hue of the theme's water (`.fx-water-tint`, as the home's sea and sky),
 * keeping its own light and shade. Fills its positioned parent. Decorative.
 */
export function TonedPhoto({ photo, sizes, className }: { photo: Photo; sizes: string; className?: string }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <div aria-hidden className={cn("absolute inset-0", className)}>
      <Image
        src={`${photo.fallback}.webp`}
        alt=""
        fill
        sizes={sizes}
        className={cn("object-cover transition-opacity duration-700", loaded && "opacity-0")}
      />
      {!failed && (
        <Image
          loader={unsplashLoader}
          src={photo.src}
          alt=""
          fill
          sizes={sizes}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn("object-cover transition-opacity duration-1000", loaded ? "opacity-100" : "opacity-0")}
        />
      )}
      <div className="fx-water-tint absolute inset-0" />
    </div>
  );
}
