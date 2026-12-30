"use client";

import type { ReactNode } from "react";
import { ArrowSquareOutIcon } from "@phosphor-icons/react/ssr";

import { ToggleGroup } from "@/react/components/ui/ToggleGroup";
import { Stage } from "@www/components/stage";
import { setSurface, type Surface, useSurface } from "@www/lib/surface";

const SURFACES = [{ value: "product", label: "Product" }, { value: "website", label: "Website" }];

export function Preview({ children, label, href, center, bleed, surface }: { children: ReactNode; label: string; href: string; center: boolean; bleed?: boolean; surface: Surface | "both" }) {
  const picked = useSurface();
  const shown = surface === "both" ? picked : surface;
  return (
    <figure className="m-0 grid min-w-0 gap-3">
      <div className="flex min-h-10 items-center gap-3 max-sm:gap-1">
        <figcaption className="mr-auto min-w-0 type-ui-strong text-fg">{label}</figcaption>
        {surface === "both" && <ToggleGroup label="Where it is used" size="sm" options={SURFACES} value={picked} onValueChange={(v) => v && setSurface(v as Surface)} />}
        <a href={surface === "both" && picked === "website" ? `${href}?surface=website` : href} target="_blank" rel="noreferrer" aria-label={`Open ${label} alone`} className="inline-flex size-10 shrink-0 items-center justify-center text-fg-muted transition-[color,background-color] duration-160 ease-standard hover:bg-surface-subtle hover:text-fg">
          <ArrowSquareOutIcon size={16} aria-hidden="true" />
        </a>
      </div>
      <div className="overflow-hidden border border-edge">
        <Stage surface={shown} center={center} bleed={bleed}>{children}</Stage>
      </div>
    </figure>
  );
}
