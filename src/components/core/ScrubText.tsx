"use client";

import { useRef } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";

const DIM = 0.15;
/** How many words are mid-fade at the same time. */
const SPREAD = 5;

/** A paragraph whose words light up one by one as the user scrolls through it. */
export function ScrubText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.5"] });

  // Writes straight to the DOM: no React re-render while scrolling.
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const words = ref.current?.children;
    if (!words) return;
    const head = v * (words.length + SPREAD);
    for (let i = 0; i < words.length; i++) {
      const lit = Math.min(1, Math.max(0, (head - i) / SPREAD));
      (words[i] as HTMLElement).style.opacity = String(DIM + (1 - DIM) * lit);
    }
  });

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="opacity-15 motion-reduce:opacity-100!">
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
