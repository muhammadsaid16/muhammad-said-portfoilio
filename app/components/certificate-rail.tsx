"use client";

import { useLocale } from "./locale-provider";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { usePrefersReducedMotion } from "./ui/use-motion-preference";

const clamp = (value: number, max: number) => Math.min(max, Math.max(0, value));

export function CertificateRail({
  heading,
  toolbar,
  footer,
  children,
  count,
  filterKey,
}: {
  heading: ReactNode;
  toolbar: ReactNode;
  footer: ReactNode;
  children: ReactNode;
  count: number;
  filterKey: string;
}) {
  const { locale, t } = useLocale();
  const scene = useRef<HTMLElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const position = useRef(0);
  const current = useRef(0);
  const pinned = useRef(false);
  const navigation = useRef<(left: number, instant?: boolean) => void>(
    () => {},
  );
  const previousFilter = useRef(filterKey);
  const cardStep = useRef(0);
  const [active, setActive] = useState(0);
  const [linked, setLinked] = useState(false);
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const root = scene.current?.closest<HTMLElement>(".portfolio");
    if (!root) return;
    const sync = () => setPaused(root.dataset.motion === "reduced");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const root = scene.current,
      panel = sticky.current,
      windowBox = viewport.current,
      rail = track.current;
    if (!root || !panel || !windowBox || !rail) return;
    let frame = 0,
      resizeFrame = 0,
      restoreFrame = 0;
    let config = {
      linked: root.dataset.mode === "scroll",
      distance: 0,
      top: parseFloat(panel.style.top) || 16,
    };
    const disabled = reduced || paused;
    const report = (left: number) => {
      position.current = clamp(left, config.distance);
      const atEnd = position.current >= config.distance - 1;
      const index =
        config.distance < 1
          ? 0
          : atEnd
            ? count - 1
            : Math.min(
                count - 1,
                Math.round(position.current / Math.max(1, cardStep.current)),
              );
      if (current.current !== index) {
        current.current = index;
        setActive(index);
      }
      if (progress.current)
        progress.current.style.transform = `scaleX(${config.distance ? position.current / config.distance : 1})`;
    };
    const update = () => {
      frame = 0;
      if (config.linked) {
        const rect = root.getBoundingClientRect();
        pinned.current =
          rect.top <= config.top &&
          rect.bottom >= panel.offsetHeight + config.top;
        const left = clamp(config.top - rect.top, config.distance);
        rail.style.transform = `translate3d(${-left}px,0,0)`;
        report(left);
      } else {
        pinned.current = false;
        report(windowBox.scrollLeft);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const measure = () => {
      const oldLinked = config.linked;
      const wasPinned = pinned.current;
      const oldPosition = position.current;
      const distance = Math.max(0, rail.scrollWidth - windowBox.clientWidth);
      const height = panel.offsetHeight;
      const enabled =
        !disabled && distance > 1 && height <= window.innerHeight - 16;
      const top = Math.max(8, Math.min(32, (window.innerHeight - height) / 2));
      const first = rail.querySelector<HTMLElement>(".certificate-card");
      cardStep.current = first
        ? first.offsetWidth +
          (parseFloat(getComputedStyle(rail).columnGap) || 0)
        : 1;
      config = { linked: enabled, distance, top };
      root.dataset.mode = enabled ? "scroll" : "manual";
      root.style.height = enabled ? `${height + distance}px` : "";
      panel.style.top = enabled ? `${top}px` : "";
      setLinked(enabled);
      if (enabled) {
        windowBox.scrollLeft = 0;
        if (wasPinned)
          window.scrollTo({
            top:
              root.getBoundingClientRect().top +
              window.scrollY -
              top +
              clamp(oldPosition, distance),
            behavior: "instant",
          });
      } else {
        rail.style.removeProperty("transform");
        windowBox.scrollLeft = clamp(oldPosition, distance);
        if (oldLinked && wasPinned)
          restoreFrame = requestAnimationFrame(() =>
            root.scrollIntoView({ block: "start", behavior: "instant" }),
          );
      }
      update();
    };
    navigation.current = (left: number, instant = false) => {
      const target = clamp(left, config.distance);
      if (config.linked)
        window.scrollTo({
          top:
            root.getBoundingClientRect().top +
            window.scrollY -
            config.top +
            target,
          behavior: disabled || instant ? "instant" : "smooth",
        });
      else
        windowBox.scrollTo({
          left: target,
          behavior: disabled || instant ? "instant" : "smooth",
        });
    };
    const resize = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(measure);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(panel);
    observer.observe(windowBox);
    observer.observe(rail);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    windowBox.addEventListener("scroll", schedule, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      windowBox.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resizeFrame);
      cancelAnimationFrame(restoreFrame);
      navigation.current = () => {};
    };
  }, [count, filterKey, reduced, paused]);

  useEffect(() => {
    if (previousFilter.current === filterKey) return;
    previousFilter.current = filterKey;
    position.current = 0;
    current.current = 0;
    setActive(0);
    navigation.current(0, true);
  }, [filterKey]);

  function focusCard(index: number) {
    const cards =
      track.current?.querySelectorAll<HTMLButtonElement>(".certificate-card");
    cards?.[clamp(index, count - 1)]?.focus({ preventScroll: true });
  }
  function keyDown(event: KeyboardEvent<HTMLDivElement>) {
    const card = (event.target as HTMLElement).closest(".certificate-card");
    if (!card) return;
    const cards = Array.from(
      track.current?.querySelectorAll(".certificate-card") ?? [],
    );
    const index = cards.indexOf(card);
    if (event.key === "ArrowRight") {
      event.preventDefault();
      focusCard(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusCard(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusCard(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusCard(count - 1);
    }
  }

  return (
    <section
      ref={scene}
      className="section credentials-section credentials-scroll-section"
      id="credentials"
      aria-label={t("Credentials")}
    >
      <div ref={sticky} className="credentials-sticky">
        {heading}
        {toolbar}
        <div
          ref={viewport}
          className="certificate-viewport"
          dir="ltr"
          role="region"
          aria-roledescription="carousel"
          aria-label={t("Certificate collection")}
          onKeyDown={keyDown}
          onFocusCapture={(event) => {
            const card = (event.target as HTMLElement).closest(
              ".certificate-card",
            );
            if (!card) return;
            const cards = Array.from(
              track.current?.querySelectorAll(".certificate-card") ?? [],
            );
            const index = cards.indexOf(card);
            if (index >= 0) navigation.current(index * cardStep.current, true);
          }}
        >
          <div ref={track} className="certificate-rail">
            {children}
          </div>
        </div>
        <div className="certificate-rail-controls" dir="ltr">
          <span
            className="rail-instruction caption-2"
            dir={locale === "ar" ? "rtl" : "ltr"}
          >
            {t(linked ? "Scroll down to explore" : "Explore the certificates")}
          </span>
          <div className="rail-progress" aria-hidden="true">
            <span ref={progress} />
          </div>
          <span className="rail-counter caption-1">
            <span>{String(active + 1).padStart(2, "0")}</span>
            <span aria-hidden="true">{t("/")}</span>
            {String(count).padStart(2, "0")}
          </span>
          <div className="rail-buttons">
            <button
              className="icon-button"
              aria-label={t("Previous certificates")}
              disabled={active === 0}
              onClick={() =>
                navigation.current(position.current - cardStep.current)
              }
            >
              <svg
                className="icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="m14 6-6 6 6 6" />
              </svg>
            </button>
            <button
              className="icon-button"
              aria-label={t("Next certificates")}
              disabled={active === count - 1}
              onClick={() =>
                navigation.current(position.current + cardStep.current)
              }
            >
              <svg
                className="icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="m10 6 6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
        {footer}
      </div>
    </section>
  );
}
