"use client";

import { useRef, type CSSProperties, type ElementType } from "react";
import { useInView } from "motion/react";
import { cn } from "@/lib/cn";

type Line = string | { text: string; className?: string };

type SplitHeadingProps = {
  as?: ElementType;
  lines: Line[];
  className?: string;
  /**
   * Hero mode: words rise on first paint (no JavaScript needed), so the heading is
   * never blocked by hydration (better LCP). It waits for `html[data-intro="done"]`,
   * which an inline script sets right away unless the desktop intro is playing.
   */
  immediate?: boolean;
};

/**
 * Heading whose words rise from a mask, line by line. The motion is pure CSS
 * (see globals.css); words are kept intact so wrapping stays natural on mobile.
 */
export function SplitHeading({ as: Tag = "h2", lines, className, immediate }: SplitHeadingProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });

  let index = 0;
  return (
    <Tag ref={ref} className={className} data-in={immediate ? undefined : inView}>
      {lines.map((line, i) => {
        const text = typeof line === "string" ? line : line.text;
        const lineClass = typeof line === "string" ? undefined : line.className;
        const words = text.split(" ");
        return (
          <span key={i} className="block">
            {words.map((word, j) => (
              <span key={j} className="inline-block overflow-hidden pb-[0.12em] align-top">
                <span className={cn("inline-block", immediate ? "split-word" : "split-word-view", lineClass)} style={{ "--i": index++ } as CSSProperties}>
                  {word}
                  {j < words.length - 1 ? "\u00a0" : ""}
                </span>
              </span>
            ))}
          </span>
        );
      })}
    </Tag>
  );
}
