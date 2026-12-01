"use client";

import { motion, useInView, type HTMLMotionProps } from "motion/react";
import { Fragment, useRef, type ReactNode, type Ref } from "react";
import { cn } from "@/lib/cn";

const EASE = [0.16, 1, 0.3, 1] as const;

/*
 * Every hidden starting state carries `data-reveal`; under
 * prefers-reduced-motion a global rule shows it at rest (globals.css).
 */

/** Fades and lifts content into view once. */
export function Reveal({
  children,
  delay = 0,
  y = 16,
  className,
  once = true,
  ...props
}: { children: ReactNode; delay?: number; y?: number; once?: boolean } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      data-reveal
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/** Staggers direct children into view. Wrap each child in <RevealItem>. */
export function RevealGroup({
  children,
  className,
  stagger = 0.08,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  as?: "div" | "ul" | "ol" | "dl";
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </Comp>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
  y = 14,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
  y?: number;
}) {
  const Comp = motion[as];
  return (
    <Comp
      data-reveal
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
      }}
    >
      {children}
    </Comp>
  );
}

/**
 * Splits a heading into words that rise from a mask. The words are the
 * heading's real text (no duplicate copy), so it reads and counts once.
 */
export function MaskText({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const words = text.split(" ");

  return (
    <Tag ref={ref as Ref<HTMLHeadingElement & HTMLParagraphElement>} className={cn("[text-wrap:balance]", className)}>
      {words.map((word, i) => (
        <Fragment key={i}>
          {/* The mask is padded past the line box so tall serifs and accents are not clipped. */}
          <span className="inline-block overflow-hidden pt-[0.2em] -mt-[0.2em] pb-[0.12em] -mb-[0.12em] align-bottom">
            <motion.span
              data-reveal
              className="inline-block"
              initial={{ y: "105%" }}
              animate={inView ? { y: "0%" } : undefined}
              transition={{ duration: 1.1, ease: EASE, delay: delay + i * 0.045 }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </Tag>
  );
}
