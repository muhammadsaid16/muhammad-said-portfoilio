"use client";

import { useSyncExternalStore } from "react";

let preference: MediaQueryList | undefined;
function media() {
  return (preference ??= window.matchMedia("(prefers-reduced-motion: reduce)"));
}
function subscribe(notify: () => void) {
  const query = media();
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

/** Reacts immediately when the system setting changes, including after mount. */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => media().matches,
    () => true,
  );
}
