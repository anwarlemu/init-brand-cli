"use client";

import { useSyncExternalStore } from "react";

export type Surface = "website" | "product";

let current: Surface = "product";
const listeners = new Set<() => void>();

export function setSurface(next: Surface) {
  current = next;
  for (const l of listeners) l();
}

const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
};

export const useSurface = () => useSyncExternalStore(subscribe, () => current, () => "product" as Surface);
