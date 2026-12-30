"use client";

import { type ReactNode, useEffect, useState } from "react";

import { Stage } from "@www/components/stage";
import type { Surface } from "@www/lib/surface";

export function Alone({ surface, center, bleed, children }: { surface: Surface | "both"; center: boolean; bleed?: boolean; children: ReactNode }) {
  const [shown, setShown] = useState<Surface>(surface === "both" ? "product" : surface);
  useEffect(() => {
    if (surface === "both" && new URLSearchParams(window.location.search).get("surface") === "website") setShown("website");
  }, [surface]);
  return <Stage surface={shown} center={center} bleed={bleed} tall>{children}</Stage>;
}
