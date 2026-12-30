import type { ReactNode } from "react";

import { cn } from "@/react/lib/cn";
import type { Surface } from "@www/lib/surface";

export function Stage({ surface, center, bleed, tall, children }: { surface: Surface; center?: boolean; bleed?: boolean; tall?: boolean; children: ReactNode }) {
  const place = cn(bleed ? "" : center ? cn("flex items-center justify-center px-8 py-10 max-sm:px-4", !tall && "min-h-48") : "p-8 max-sm:p-4");
  const inner = <div className={center ? "min-w-0 max-w-full" : "min-w-0 max-w-full w-full"}>{children}</div>;
  if (surface === "website") return <div className={cn("bg-surface text-fg", tall && "min-h-dvh", place)}>{inner}</div>;
  return (
    <div data-surface="product" className={cn("relative wash type-ui text-fg", tall ? "grid min-h-dvh p-2" : "p-2")}>
      <div className={cn("relative pane", place)}>{inner}</div>
    </div>
  );
}
