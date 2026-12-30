import { readFileSync } from "node:fs";
import path from "node:path";

import { Logo } from "@/react/components/visuals/Logo";
import { Ribbon } from "@/react/components/visuals/Ribbon";
import { StampRow } from "@/react/components/visuals/StampRow";
import { ThreadArt } from "@/react/components/visuals/ThreadArt";
import { Code, Command, PageBody, PageHead, Section } from "@www/components/chrome";
import { CLI, assetBase } from "@www/lib/registry";

export const metadata = { title: "Theme" };

type Token = { value: string; light: string; dark: string };
const tokens = (JSON.parse(readFileSync(path.join(process.cwd(), "../../build/tokens.json"), "utf8")) as { tokens: Record<string, Token> }).tokens;
const all = Object.entries(tokens);
const value = (name: string) => tokens[name]?.light ?? "";

const BASE = ["blue", "blue-hover", "blue-press", "blue-mid", "blue-light", "night", "night-2", "dusk", "violet", "haze", "mist", "dawn", "peach", "lilac", "lavender", "tint", "field", "paper", "white"].map((n) => `--ds-color-${n}`);
const ROLES = all.filter(([k, v]) => k.startsWith("--ds-color-") && v.value.startsWith("var("));

const TYPE = [
  ["type-display-fluid", "DM Sans 400, 92 (44 on phones): the home headline"],
  ["type-section", "DM Sans 400, 56 (36 on phones): every section head"],
  ["type-heading-2", "DM Sans 500, 36 (28 on phones): a big quote or figure"],
  ["type-heading-3", "DM Sans 500, 24 (20 on phones): a card's or a dialog's head"],
  ["type-heading-4", "DM Sans 500, 20: a small head"],
  ["type-body-lg", "DM Sans 400, 20: a lead paragraph"],
  ["type-body", "DM Sans 400, 16: running copy"],
  ["type-label", "DM Sans 500, 16: buttons and labels"],
  ["type-ui", "DM Sans 400, 16: fields, rows and menus (13 in the product)"],
  ["type-caption", "DM Sans 400, 14: times, hints and small print (12 in the product)"],
  ["type-code", "DM Mono 13: keys, ids and code"],
] as const;
const GRADIENTS = ["lead", "dusk", "dawn", "day", "evening", "close", "foot"] as const;
const OBJECTS = ["lock", "key", "laptop", "licenses", "servers", "voice", "field", "peak"] as const;
const CORNERS = [
  ["notch-check", "a checkbox"],
  ["notch-chip", "a small chip"],
  ["notch-control", "buttons"],
  ["notch-field", "fields"],
  ["notch-container", "cards"],
  ["notch-panel", "menus and panels"],
  ["notch-dialog", "dialogs"],
] as const;
const GLASS = [
  ["bg-surface-raised notch-container border rim-edge-card", "cards and tables"],
  ["bg-surface-field notch-field border rim-edge", "fields"],
  ["bg-action-secondary notch-control border rim-edge", "buttons"],
  ["bg-surface-overlay notch-panel shadow-ds-float", "menus and floating bars"],
] as const;
const STAMPS = [
  { title: "IT security", text: "Renews certificates before they expire.", art: "lock" as const },
  { title: "Access", text: "Lets people back in, day or night.", art: "key" as const },
  { title: "Devices", text: "Sets up laptops before day one.", art: "laptop" as const },
];

const LOCKUPS = [
  ["horizontal", 48],
  ["mark", 64],
] as const;

function Swatch({ name, big, both }: { name: string; big?: boolean; both?: boolean }) {
  return (
    <div className="grid min-w-0 gap-2">
      <div className={big ? "h-24 border border-edge" : "h-14 border border-edge"} style={{ background: `var(${name})` }} />
      <div className="min-w-0">
        <p className="truncate type-code text-fg">{name.replace("--ds-color-", "")}</p>
        <p className="truncate type-code text-fg-muted">{both ? `${value(name)}, ${tokens[name]?.dark ?? ""}` : value(name)}</p>
      </div>
    </div>
  );
}

function Table({ rows }: { rows: [string, string, string?][] }) {
  return (
    <div className="overflow-hidden border border-edge">
      <div className="overflow-x-auto fade-x">
        <table className="w-full border-collapse type-ui">
          <tbody>
            {rows.map(([name, v, note]) => (
              <tr key={name}>
                <td className="border-b border-edge px-4 py-2.5 type-code text-fg">{name}</td>
                <td className="border-b border-edge px-4 py-2.5 type-code text-fg-soft">{v}</td>
                <td className="border-b border-edge px-4 py-2.5 type-caption text-fg-muted">{note ?? ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function ThemePage() {
  const pick = (prefix: string) => all.filter(([k]) => k.startsWith(prefix)).map(([k, v]) => [k, v.value] as [string, string]);
  return (
    <>
      <PageHead eyebrow="Brand" title="Theme" description="Colors, gradients, type, logos, the ribbon, corners and motion. Components already use these. Use the same names in new work." />
      <PageBody className="max-w-250">
        <Section id="logo" title="Logo" description="The lettering in the text color of its ground, and the mark, the n on a blue square. Use one of them, never both side by side.">
          <div className="grid gap-3 md:grid-cols-2">
            <div className="relative plate-container rim-edge paper-surface-raised p-8 max-sm:p-5"><Logo variant="horizontal" height={48} label="Init, the lettering" /></div>
            <div className="relative plate-container rim-edge paper-surface-raised p-8 max-sm:p-5"><Logo variant="mark" height={48} label="Init, the mark" /></div>
          </div>
          <p className="type-ui text-fg-muted">Files: <span className="type-code text-fg-soft">{assetBase}/logo/&lt;horizontal or mark&gt;-color.svg</span>, <span className="type-code text-fg-soft">-ink.svg</span> and <span className="type-code text-fg-soft">-white.svg</span>, plus favicon.svg and the avatars. <span className="type-code text-fg-soft">{CLI} brand --section logos</span> lists them.</p>
        </Section>

        <Section id="color" title="Color" description="Near-white pages in light, night blue in dark, and one action color, blue. Violet, pink and peach appear only in the ribbon and the gradients.">
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-7">{BASE.map((n) => <Swatch key={n} name={n} big />)}</div>
          <div className="grid gap-2">
            <p className="type-label text-fg-muted">Roles, in the theme you are reading in (values are light, then dark)</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{ROLES.map(([n]) => <Swatch key={n} name={n} both />)}</div>
          </div>
        </Section>

        <Section id="gradients" title="Gradients" description="The grounds of the home page from top to bottom. Keep them in this order.">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {GRADIENTS.map((g) => (
              <div key={g} className="grid gap-2"><div className="h-40 border border-edge" style={{ background: `var(--ds-gradient-${g})` }} /><p className="type-code text-fg">bg-{g}</p></div>
            ))}
          </div>
        </Section>

        <Section id="type" title="Type" description="DM Sans at two weights, 400 and 500. DM Mono for keys, ids and code. Sentence case.">
          <div className="divide-y divide-edge border border-edge px-5">
            {TYPE.map(([cls, note]) => (
              <div key={cls} className="grid items-baseline gap-2 py-5 md:grid-cols-[14rem_1fr]">
                <div><p className="type-code text-fg">{cls}</p><p className="type-caption text-fg-muted">{note}</p></div>
                <p className={`${cls} min-w-0 text-fg`}>Your next IT hire is AI.</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="ribbon" title="Ribbon" description="The band of threads behind the first screen, drawn live. Move the pointer over it and light runs along the threads.">
          <div className="relative isolate h-100 overflow-hidden border border-edge bg-surface"><Ribbon route="cross" /></div>
          <Command command={`${CLI} illustrate ribbon --route cross`} />
        </Section>

        <Section id="drawings" title="Thread drawings" description="Objects and waves drawn in the ribbon's threads. They turn slowly toward the pointer and take the text color.">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {OBJECTS.map((n) => (
              <div key={n} className="grid gap-2"><div className="h-44 border border-edge bg-surface-raised p-3 text-fg paper-surface-raised"><ThreadArt art={n} /></div><p className="type-code text-fg">{n}</p></div>
            ))}
          </div>
        </Section>

        <Section id="stamps" title="Stamps" description="Perforated sheets for use cases, in blue, cream, ink and beige, leaning one to three degrees.">
          <div className="min-w-0 border border-edge bg-dusk px-4 py-6"><StampRow stamps={STAMPS} /></div>
        </Section>

        <Section id="shape" title="Corners, lines and shadows" description="On the website everything is square with one cut corner, top right, and a 1px line that follows the cut. Only what floats has a shadow. In the product the same classes give round corners and glass.">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {CORNERS.map(([c, use]) => (
              <div key={c} className="grid gap-2"><div className={`h-20 border rim-edge-strong bg-surface-raised ${c}`} /><p className="type-code text-fg">{c}</p><p className="type-caption text-fg-muted">{use}</p></div>
            ))}
          </div>
          <Table rows={[...pick("--ds-notch-"), ...pick("--ds-radius-"), ...pick("--ds-border-"), ...pick("--ds-shadow-"), ...pick("--ds-space-"), ...pick("--ds-size-"), ...pick("--ds-layout-")]} />
        </Section>

        <Section id="product" title="Product surface" description="The app is a frosted pane over a soft, grainy wash. Set data-surface='product' on the app's root, or use the app shell, and every component inside takes round corners, glass fills and 13px text.">
          <div data-surface="product" className="relative wash grid gap-2 overflow-hidden border border-edge p-2 type-ui text-fg">
            <div className="relative pane grid gap-4 p-6 sm:grid-cols-4">
              {GLASS.map(([c, use]) => (
                <div key={c} className="grid content-start gap-2"><div className={`h-20 ${c}`} /><p className="type-code text-fg">{c.split(" ")[0]}</p><p className="type-caption text-fg-muted">{use}</p></div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="motion" title="Motion" description="One strong ease-out. Color changes in 160ms, a menu enters in 160ms and leaves in 120ms, a dialog enters in 240ms, and a press scales a button to 0.97. Icons never move on hover.">
          <Table rows={[...pick("--ds-duration-"), ...pick("--ds-easing-")]} />
        </Section>

        <Section id="canvas" title="Graphic sizes" description="Posts 1080x1080, ads 1080x1350, stories 1080x1920, slides 1920x1080.">
          <Table rows={pick("--ds-asset-")} />
        </Section>

        <Section id="import" title="Import the theme" description="init adds these imports to the project's main stylesheet.">
          <Command command={`${CLI} init`} />
          <Code title="app/globals.css" code={`@import "tailwindcss";\n@import "./init-ds/brand.css";\n@import "./init-ds/theme.css";`} />
        </Section>
      </PageBody>
    </>
  );
}
