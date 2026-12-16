"use client";

import { useLocale } from "./locale-provider";

import { usePrefersReducedMotion as useReducedMotion } from "./ui/use-motion-preference";

import { useEffect, useRef, useState } from "react";
import { animate, inView, type AnimationPlaybackControls } from "motion/react";
import { ScrollProgress } from "./ui/motion-primitives";

/** Scoped progressive enhancement: the server-rendered content starts readable. */
export function EditorialMotion() {
  const { t } = useLocale();
  const marker = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const disabled = reduced || paused;
  useEffect(() => {
    const root = marker.current?.closest<HTMLElement>(".portfolio");
    if (!root) return;
    root.dataset.motion = disabled ? "reduced" : "full";
    if (disabled)
      return () => {
        delete root.dataset.motion;
      };
    const controls: AnimationPlaybackControls[] = [];
    const cleanups: (() => void)[] = [];
    const changed: HTMLElement[] = [];
    const ease = [0.22, 1, 0.36, 1] as const;
    const reveal = (node: HTMLElement, delay = 0) => {
      if (node.getBoundingClientRect().bottom < 0) return;
      changed.push(node);
      cleanups.push(
        inView(
          node,
          () => {
            controls.push(
              animate(
                node,
                { opacity: [0.1, 1], y: [28, 0] },
                { duration: 0.8, delay, ease },
              ),
            );
          },
          { amount: 0.12, margin: "0px 0px -24px 0px" },
        ),
      );
    };
    root
      .querySelectorAll<HTMLElement>(
        ".section-heading,.about-heading,.about-copy > p,.compact-skills,.contact-section > div,.faq-section > div:first-child,.tagline-signature,.site-footer",
      )
      .forEach((node) => reveal(node));
    root
      .querySelectorAll<HTMLElement>(".project-card")
      .forEach((node, index) => reveal(node, (index % 3) * 0.07));
    root
      .querySelectorAll<HTMLElement>(".proof-brand")
      .forEach((node, index) => reveal(node, index * 0.1));
    root
      .querySelectorAll<HTMLElement>(
        ".editorial-copy>.eyebrow,.editorial-copy>.hero-description,.editorial-copy>.hero-actions,.hero-visual",
      )
      .forEach((node, index) => reveal(node, 0.1 + index * 0.12));
    const fold = root.querySelector<HTMLElement>(".fold-art");
    if (fold)
      cleanups.push(
        inView(fold, () => {
          fold.dataset.floating = "true";
          return () => {
            delete fold.dataset.floating;
          };
        }),
      );
    const art = root.querySelector<HTMLElement>(".hero-visual");
    const sculpture = root.querySelector<SVGElement>(".fold-sculpture");
    if (
      art &&
      sculpture &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      let hover: AnimationPlaybackControls | undefined;
      const move = (event: PointerEvent) => {
        const rect = art.getBoundingClientRect();
        hover?.stop();
        hover = animate(
          sculpture,
          {
            rotate: -10,
            x: -4,
            y: 8,
            rotateX: -((event.clientY - rect.top) / rect.height - 0.5) * 12,
            rotateY: ((event.clientX - rect.left) / rect.width - 0.5) * 16,
          },
          { type: "spring", stiffness: 130, damping: 24 },
        );
      };
      const leave = () => {
        hover?.stop();
        hover = animate(
          sculpture,
          { rotate: -10, x: -4, y: 8, rotateX: 0, rotateY: 0 },
          { type: "spring", stiffness: 130, damping: 24 },
        );
      };
      art.addEventListener("pointermove", move);
      art.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        art.removeEventListener("pointermove", move);
        art.removeEventListener("pointerleave", leave);
        hover?.stop();
        sculpture.style.removeProperty("transform");
      });
    }
    return () => {
      cleanups.forEach((cleanup) => cleanup());
      controls.forEach((control) => control.stop());
      changed.forEach((node) => {
        node.style.removeProperty("transform");
        node.style.removeProperty("opacity");
      });
      delete root.dataset.motion;
      if (fold) delete fold.dataset.floating;
    };
  }, [disabled]);
  return (
    <>
      <span ref={marker} hidden />
      <ScrollProgress />
      <button
        className="motion-toggle caption-2"
        aria-label={t(
          reduced
            ? "Reduced motion enabled"
            : paused
              ? "Enable animations"
              : "Pause animations",
        )}
        onClick={() => setPaused(!paused)}
        aria-pressed={paused}
        disabled={!!reduced}
        title={t(
          reduced
            ? "Reduced motion is enabled in your system settings"
            : paused
              ? "Enable animations"
              : "Pause animations",
        )}
      >
        <span
          className={`motion-toggle-symbol ${disabled ? "is-paused" : ""}`}
          aria-hidden="true"
        >
          {disabled ? "Ⅱ" : "✳"}
        </span>
        <span className="motion-toggle-label">
          {t(reduced ? "Reduced motion" : paused ? "Motion off" : "Motion on")}
        </span>
      </button>
    </>
  );
}
