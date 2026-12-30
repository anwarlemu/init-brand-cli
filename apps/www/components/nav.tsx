"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpenIcon, ImageIcon, ImagesIcon, ListIcon, MagnifyingGlassIcon, MoonIcon, PaletteIcon, PenNibIcon, SparkleIcon, SquaresFourIcon, SunIcon, XIcon } from "@phosphor-icons/react/ssr";

import { Input } from "@/react/components/ui/Input";
import { Logo } from "@/react/components/visuals/Logo";
import { cn } from "@/react/lib/cn";

type Entry = { name: string; title: string };
type Group = { id: string; label: string; items: Entry[] };

const ROW =
  "flex h-9 items-center gap-2.5 px-3 type-ui text-fg-muted outline-none transition-[color,background-color] duration-160 ease-standard hover:bg-surface-subtle hover:text-fg aria-[current=page]:bg-surface-subtle aria-[current=page]:text-fg";

const PAGES = [
  { href: "/", label: "Introduction", icon: BookOpenIcon },
  { href: "/components", label: "All components", icon: SquaresFourIcon },
  { href: "/theme", label: "Theme", icon: PaletteIcon },
  { href: "/assets", label: "Assets", icon: ImagesIcon },
  { href: "/illustrations", label: "Ribbon and drawings", icon: SparkleIcon },
  { href: "/figma", label: "Figma", icon: PenNibIcon },
];

function Rows({ groups, query, onNavigate }: { groups: Group[]; query: string; onNavigate: () => void }) {
  const pathname = usePathname();
  const q = query.trim().toLowerCase();
  const shown = groups.map((g) => ({ ...g, items: q ? g.items.filter((e) => e.title.toLowerCase().includes(q) || e.name.includes(q)) : g.items })).filter((g) => g.items.length);
  return (
    <>
      {!q && (
        <ul className="grid gap-0.5">
          {PAGES.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link href={href} onClick={onNavigate} aria-current={pathname === href ? "page" : undefined} className={ROW}>
                <Icon size={16} aria-hidden="true" />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
      {shown.length ? (
        shown.map((g) => (
          <div key={g.id}>
            <p className="mb-2 px-3 type-caption-strong text-fg-muted">{g.label}</p>
            <ul className="grid gap-0.5">
              {g.items.map((e) => {
                const href = `/components/${e.name}`;
                return (
                  <li key={e.name}>
                    <Link href={href} onClick={onNavigate} aria-current={pathname === href ? "page" : undefined} className={ROW}>
                      {e.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))
      ) : (
        <p className="px-3 type-ui text-fg-muted">Nothing matches.</p>
      )}
    </>
  );
}

function ThemeButton() {
  const flip = () => {
    const root = document.documentElement;
    const dark = root.dataset.theme !== "dark";
    if (dark) root.dataset.theme = "dark";
    else delete root.dataset.theme;
    localStorage.setItem("ds-theme", dark ? "dark" : "light");
  };
  return (
    <button type="button" aria-label="Switch between light and dark" onClick={flip} className="group inline-flex size-10 cursor-pointer items-center justify-center text-fg-muted transition-[color,background-color] duration-160 ease-standard hover:bg-surface-subtle hover:text-fg">
      <MoonIcon size={18} aria-hidden="true" className="[[data-theme=dark]_&]:hidden" />
      <SunIcon size={18} aria-hidden="true" className="hidden [[data-theme=dark]_&]:block" />
    </button>
  );
}

export function DocsRail({ groups }: { groups: Group[] }) {
  const [query, setQuery] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const close = React.useCallback(() => setOpen(false), []);
  return (
    <>
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-edge bg-surface px-4 lg:hidden">
        <Link href="/" aria-label="Init design system" className="block">
          <Logo height={22} />
        </Link>
        <div className="flex items-center">
        <ThemeButton />
        <button type="button" aria-expanded={open} aria-controls="docs-rail" onClick={() => setOpen((o) => !o)} className="inline-flex size-10 items-center justify-center text-fg transition-[background-color] duration-160 ease-standard hover:bg-surface-subtle">
          {open ? <XIcon size={20} aria-hidden="true" /> : <ListIcon size={20} aria-hidden="true" />}
          <span className="sr-only">{open ? "Close the library" : "Open the library"}</span>
        </button>
        </div>
      </div>
      <nav
        id="docs-rail"
        aria-label="Library"
        className={cn("z-20 flex-col border-r border-edge bg-surface max-lg:fixed max-lg:inset-x-0 max-lg:top-14 max-lg:bottom-0 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-(--ds-layout-rail) lg:shrink-0", open ? "flex" : "hidden")}
      >
        <div className="mt-5 mr-3 mb-4 ml-6 hidden items-center justify-between lg:flex">
          <Link href="/" aria-label="Init design system" className="block w-fit">
            <Logo height={24} />
          </Link>
          <ThemeButton />
        </div>
        <div className="relative mx-3 mt-3 mb-4 lg:mt-0">
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter components" aria-label="Filter components" size="sm" className="pl-9" />
          <MagnifyingGlassIcon size={16} aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-fg-muted" />
        </div>
        <div className="grid min-h-0 flex-1 content-start gap-6 overflow-y-auto overscroll-contain px-3 pb-8 fade-y [scrollbar-width:thin]">
          <Rows groups={groups} query={query} onNavigate={close} />
        </div>
      </nav>
    </>
  );
}
