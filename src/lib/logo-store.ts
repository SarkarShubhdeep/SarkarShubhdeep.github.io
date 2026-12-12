"use client";

import { useSyncExternalStore } from "react";
import { logos } from "./logos";

// Tiny shared store for the current logo, so the footer switcher, the nav mark
// and the browser tab icon all stay in step. Remembered per visitor.
const KEY = "logo-index";
let index = 0;
const listeners = new Set<() => void>();

if (typeof window !== "undefined") {
  try {
    const saved = Number(window.localStorage.getItem(KEY));
    if (Number.isInteger(saved) && saved >= 0 && saved < logos.length) index = saved;
  } catch {
    // storage blocked: start from the first logo
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setLogoIndex(next: number) {
  index = ((next % logos.length) + logos.length) % logos.length;
  try {
    window.localStorage.setItem(KEY, String(index));
  } catch {
    // fine, it just won't be remembered
  }
  listeners.forEach((l) => l());
}

export function useLogoIndex() {
  return useSyncExternalStore(subscribe, () => index, () => 0);
}
