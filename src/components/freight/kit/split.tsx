import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./motion";

/**
 * Two columns: a picture (or any visual) and content, stacked on phones with the
 * content first. `reverse` puts the media on the left from lg. `ratio` sets the
 * columns: "even" (6/6) or "wide-content" (media 5, content 7).
 */
export function FxSplit({
  media,
  children,
  reverse = false,
  ratio = "even",
  align = "center",
  className,
}: {
  media: ReactNode;
  children: ReactNode;
  reverse?: boolean;
  ratio?: "even" | "wide-content";
  align?: "start" | "center";
  className?: string;
}) {
  const content = ratio === "even" ? "lg:col-span-6" : "lg:col-span-7";
  const side = ratio === "even" ? "lg:col-span-6" : "lg:col-span-5";
  return (
    <div className={cn("grid gap-10 lg:grid-cols-12 lg:gap-14", align === "center" ? "lg:items-center" : "lg:items-start", className)}>
      <div className={cn(content, reverse && "lg:order-2")}>{children}</div>
      <Reveal delay={0.1} className={cn(side, reverse && "lg:order-1")}>
        {media}
      </Reveal>
    </div>
  );
}
