"use client";

import { usePrefersReducedMotion as useReducedMotion } from "./use-motion-preference";

// Adapted from Julien Thibeaut's MIT-licensed Motion Primitives, found on 21st.dev.
// Sources and original copyright notice: THIRD_PARTY_NOTICES.md.
import { useEffect, useRef, type ReactNode } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
} from "motion/react";

/** Magnetic: local pointer tracking, with the upstream independent x/y springs. */
export function Magnetic({
  children,
  className = "",
  intensity = 0.18,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 160, damping: 22, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 160, damping: 22, mass: 0.3 });
  return (
    <motion.div
      ref={ref}
      className={`magnetic ${className}`}
      style={{ x: reduced ? 0 : springX, y: reduced ? 0 : springY }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse" || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * intensity);
        y.set((event.clientY - rect.top - rect.height / 2) * intensity);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      onBlur={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Text Effect: a restrained per-line variant of the upstream segmented reveal. */
export function TextEffect({
  lines,
  className = "",
  accentLast = false,
}: {
  lines: string[];
  className?: string;
  accentLast?: boolean;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (reduced || !ref.current) return;
    const segments = ref.current.querySelectorAll<HTMLElement>(
      ".text-effect-line>span",
    );
    const controls = Array.from(segments, (segment, index) =>
      animate(
        segment,
        { y: ["105%", "0%"], opacity: [0.2, 1] },
        { duration: 0.85, delay: 0.1 + index * 0.13, ease: [0.22, 1, 0.36, 1] },
      ),
    );
    return () => {
      controls.forEach((control) => control.stop());
      segments.forEach((segment) => {
        segment.style.removeProperty("transform");
        segment.style.removeProperty("opacity");
      });
    };
  }, [reduced]);
  return (
    <span ref={ref} className={`text-effect ${className}`}>
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line, index) => (
        <span className="text-effect-line" key={line} aria-hidden="true">
          <span
            className={
              accentLast && index === lines.length - 1 ? "accent-text" : ""
            }
          >
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}

/** Scroll Progress: upstream scroll-to-spring binding, with reduced-motion parity. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 50,
    restDelta: 0.001,
  });
  const reduced = useReducedMotion();
  return (
    <motion.div
      className="reading-progress"
      style={{ scaleX: reduced ? scrollYProgress : scaleX }}
      aria-hidden="true"
    />
  );
}
