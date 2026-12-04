import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { FxArrowLabel } from "./arrow-label";

/**
 * A card: 14px radius on a quiet tone step (soft on paper, white on soft, a
 * light veil on dark tones). With `href` the whole card is one link and lifts
 * on hover; give it a `cta` (e.g. common.readMore) to show the arrow line.
 *
 * Slots: `media` (on top, full bleed, e.g. <FxMedia> or an image), `label`
 * (small functional label), `title`, `text`, `children` (anything after).
 * `as` sets the element (li inside lists). `titleAs` the heading level.
 */
export function FxCard({
  href,
  media,
  label,
  title,
  text,
  cta,
  children,
  as: Tag = "div",
  titleAs: Title = "h3",
  className,
}: {
  href?: string;
  media?: ReactNode;
  label?: string;
  title?: string;
  text?: string;
  cta?: string;
  children?: ReactNode;
  as?: "div" | "li" | "article";
  titleAs?: "h2" | "h3" | "h4";
  className?: string;
}) {
  const body = (
    <>
      {media && <div className="relative overflow-hidden rounded-t-[14px]">{media}</div>}
      <div className="flex flex-1 flex-col p-6 md:p-7">
        {label && <p className="fx-label text-[0.6875rem] text-fx-on-mute">{label}</p>}
        {title && (
          <Title className={cn("fx-title text-[clamp(1.2rem,1.6vw,1.45rem)] text-fx-on", label && "mt-3")}>{title}</Title>
        )}
        {text && <p className="mt-3 text-[0.9875rem] leading-relaxed text-fx-on-mute">{text}</p>}
        {children}
        {href && cta && (
          <FxArrowLabel
            text={cta}
            className="fx-label mt-auto block pt-6 text-[0.75rem] text-fx-on-link"
            arrowClassName="transition-transform duration-200 group-hover/card:translate-x-1 motion-reduce:transform-none"
          />
        )}
      </div>
    </>
  );

  if (href) {
    return (
      <Tag className={cn("flex", className)}>
        <Link href={href} className="fx-card fx-card-link group/card w-full">
          {body}
        </Link>
      </Tag>
    );
  }
  return <Tag className={cn("fx-card", className)}>{body}</Tag>;
}

/**
 * A framed picture for cards and splits: rounded 14px, the soft tone behind
 * while it loads, a fixed aspect ratio. Put a next/image with `fill` (and
 * `sizes`) or an <FxThemeImage fill> inside.
 */
export function FxMedia({ children, ratio = "4 / 3", className }: { children: ReactNode; ratio?: string; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-[14px] bg-fx-soft", className)} style={{ aspectRatio: ratio }}>
      {children}
    </div>
  );
}
