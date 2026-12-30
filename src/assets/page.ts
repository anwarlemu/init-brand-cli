import type { SectionInfo } from '../design/types.js';
import { brand } from '../lib/brand.js';
import { plainPage } from './plain.js';
import { DRAWINGS, OBJECTS } from './threads.js';

const LINK = [{ id: 'label', required: true }, { id: 'href' }];
export const SECTIONS: SectionInfo[] = [
	{ type: 'header', description: 'The site header: the lettering, links and up to two buttons. Right before a hero it sits inside it, over the ribbon.', copy: [{ id: 'primary' }, { id: 'primary-href' }, { id: 'secondary' }, { id: 'secondary-href' }], items: { count: [0, 7], copy: LINK } },
	{ type: 'hero', description: 'The first screen: the ribbon, the headline at the foot left, a paragraph and up to two buttons.', copy: [{ id: 'title', required: true }, { id: 'text' }, { id: 'primary' }, { id: 'primary-href' }, { id: 'secondary' }, { id: 'secondary-href' }] },
	{ type: 'stamps', description: 'A row of leaning stamps under a head, on the dusk gradient. `art` names a drawing; without it the objects take turns.', copy: [{ id: 'title', required: true }, { id: 'label' }], items: { count: [1, 5], copy: [{ id: 'title', required: true }, { id: 'text' }, { id: 'art' }] } },
	{ type: 'features', description: 'Numbered features, words on one side and a thread drawing on the other, changing sides.', copy: [], items: { count: [1, 6], copy: [{ id: 'title', required: true }, { id: 'text' }, { id: 'label' }, { id: 'points' }, { id: 'art' }] } },
	{ type: 'cards', description: 'A grid of cards: a title and a line each.', copy: [{ id: 'title' }, { id: 'text' }, { id: 'label' }], items: { count: [2, 9], copy: [{ id: 'title', required: true }, { id: 'text' }] } },
	{ type: 'pricing', description: 'Plans side by side: a name, the price, what it includes and a button.', copy: [{ id: 'title' }, { id: 'text' }], items: { count: [1, 4], copy: [{ id: 'title', required: true }, { id: 'price' }, { id: 'features' }, { id: 'cta' }, { id: 'href' }] } },
	{ type: 'quote', description: 'One quote with a name and role (Acme, never a real person).', copy: [{ id: 'quote', required: true }, { id: 'name', required: true }, { id: 'role' }] },
	{ type: 'faq', description: 'Questions and answers that open one at a time.', copy: [{ id: 'title' }], items: { count: [1, 20], copy: [{ id: 'question', required: true }, { id: 'answer', required: true }] } },
	{ type: 'trust', description: 'A panel with a head, a line, a button and up to three seals.', copy: [{ id: 'title', required: true }, { id: 'text' }, { id: 'primary' }, { id: 'primary-href' }], items: { count: [0, 3], copy: [{ id: 'title', required: true }, { id: 'note' }] } },
	{ type: 'signup', description: 'A head and the email form beside a pile of stamps.', copy: [{ id: 'title', required: true }, { id: 'text' }, { id: 'action' }], items: { count: [0, 3], copy: [{ id: 'title', required: true }, { id: 'text' }, { id: 'art' }] } },
	{ type: 'cta', description: 'The closing stamp: the lettering, the curl of threads, a statement and a button.', copy: [{ id: 'title', required: true }, { id: 'primary' }, { id: 'primary-href' }] },
	{ type: 'footer', description: 'The site footer: links, the legal line and the lettering cut from lines.', copy: [{ id: 'legal' }], items: { count: [0, 14], copy: LINK } },
];

type Outline = { title?: string; sections: { type: string; copy?: Record<string, string>; items?: Record<string, string>[] }[] };
type Section = Outline['sections'][number];
type Node = { c: string; group: string; el: string; props: Record<string, unknown>; words?: string; kids?: Part[]; slot?: string; look?: string };
type Part = Node | { box: Box; kids: Part[] } | { list: string[] };
type Box = 'wrap' | 'wide' | 'grid' | 'pair' | 'stack' | 'art';

const href = (v?: string) => v?.trim() || '#';
const split = (v?: string) => (v ? v.split('|').map((x) => x.trim()).filter(Boolean) : []);
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const node = (c: string, group: string, props: Record<string, unknown>, o: Partial<Node> = {}): Node => ({ c, group, el: c.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase(), props: Object.fromEntries(Object.entries(props).filter(([, v]) => v !== undefined && v !== '' && !(Array.isArray(v) && !v.length))), ...o });
const box = (b: Box, ...kids: Part[]): Part => ({ box: b, kids });

const WAVES = ['voice', 'peak', 'field'];
const artOf = (v: string | undefined, i: number, pool: string[]) => {
	if (!v?.trim()) return pool[i % pool.length]!;
	const name = v.trim().toLowerCase();
	if (!DRAWINGS.includes(name) || ['swirl', 'net', 'rays'].includes(name)) throw new Error(`There is no drawing "${v}". Choose from: ${[...OBJECTS, ...WAVES, 'curl'].join(', ')}.`);
	return name;
};
const actionsOf = (c: Record<string, string>) => [c.primary ? { label: c.primary, href: href(c['primary-href']) } : undefined, c.secondary ? { label: c.secondary, href: href(c['secondary-href']), variant: 'secondary' } : undefined].filter(Boolean);

type Block = { ground?: 'dusk' | 'close' | 'foot'; bare?: boolean; parts: Part[] };

function blocksOf(o: Outline): Block[] {
	const out: Block[] = [];
	const header = (s: Section, ground?: string) => node('SiteHeader', 'site', { links: (s.items ?? []).map((i) => ({ label: i.label!, href: href(i.href) })), actions: actionsOf(s.copy ?? {}), ground });
	o.sections.forEach((s, n) => {
		const c = s.copy ?? {};
		const items = s.items ?? [];
		const head = (o2: Record<string, unknown> = {}) => (c.title ? [node('SectionHead', 'site', { label: c.label, title: c.title, text: c.text, ...o2 })] : []);
		switch (s.type) {
			case 'header':
				if (o.sections[n + 1]?.type !== 'hero') out.push({ bare: true, parts: [header(s)] });
				break;
			case 'hero': {
				const before = o.sections[n - 1];
				out.push({ bare: true, parts: [node('Hero', 'site', { title: c.title, text: c.text, actions: actionsOf(c) }, before?.type === 'header' ? { kids: [header(before, 'clear')] } : {})] });
				break;
			}
			case 'stamps':
				out.push({ ground: 'dusk', parts: [box('wrap', ...head()), box('wide', node('StampRow', 'visuals', { stamps: items.map((i, k) => ({ title: i.title, ...(i.text ? { text: i.text } : {}), art: artOf(i.art, k, OBJECTS) })) }))] });
				break;
			case 'features':
				out.push({ parts: [box('wrap', box('stack', ...items.map((i, k) => node('Feature', 'site', { number: k + 1, label: i.label, title: i.title, text: i.text, points: split(i.points), flip: k % 2 === 1 || undefined }, { kids: [box('art', node('ThreadArt', 'visuals', { art: artOf(i.art, k, OBJECTS) }, { look: 'size-full' }))] }))))] });
				break;
			case 'cards':
				out.push({ parts: [box('wrap', ...head({ layout: c.text ? 'split' : undefined }), box('grid', ...items.map((i) => node('Card', 'ui', { title: i.title, description: i.text }))))] });
				break;
			case 'pricing':
				out.push({ parts: [box('wrap', ...head({ layout: c.text ? 'split' : undefined }), box('grid', ...items.map((i) => node('Card', 'ui', { title: i.title, description: i.price }, { kids: [...(i.features ? [{ list: split(i.features) }] : []), ...(i.cta ? [node('Button', 'ui', { href: href(i.href) }, { words: i.cta, slot: 'actions' })] : [])] }))))] });
				break;
			case 'quote':
				out.push({ parts: [box('wrap', node('SectionHead', 'site', { title: c.quote, text: [c.name, c.role].filter(Boolean).join(', ') }))] });
				break;
			case 'faq':
				out.push({ parts: [box('wrap', box('pair', ...head(), node('Accordion', 'ui', {}, { kids: items.map((i, k) => node('AccordionItem', 'ui', { value: `q${k + 1}`, title: i.question }, { words: i.answer })) })))] });
				break;
			case 'trust':
				out.push({ parts: [box('wrap', node('TrustPanel', 'site', { title: c.title, text: c.text, action: actionsOf(c)[0], seals: items.map((i, k) => ({ title: i.title, ...(i.note ? { note: i.note } : {}), kind: ['swirl', 'net', 'rays'][k % 3] })) }))] });
				break;
			case 'signup':
				out.push({ parts: [box('wrap', box('pair', box('stack', ...head(), node('SignupForm', 'site', { action: c.action })), ...(items.length ? [node('StampRow', 'visuals', { layout: 'pile', stamps: items.map((i, k) => ({ title: i.title, ...(i.text ? { text: i.text } : {}), art: artOf(i.art, k, WAVES) })) })] : [])))] });
				break;
			case 'cta':
				out.push({ ground: 'close', parts: [box('wrap', node('CoverStamp', 'site', { title: c.title, action: actionsOf(c)[0] }))] });
				break;
			case 'footer':
				out.push({ ground: 'foot', bare: true, parts: [node('SiteFooter', 'site', { links: items.map((i) => ({ label: i.label!, href: href(i.href) })), legal: c.legal })] });
				break;
		}
	});
	return out;
}

const CLASS: Record<Box, string> = {
	wrap: 'mx-auto w-full max-w-(--ds-layout-page) px-(--ds-layout-gutter)',
	wide: 'mx-auto mt-8 w-full max-w-(--ds-layout-page-wide) lg:px-10',
	grid: 'mt-10 grid gap-4 first:mt-0 sm:grid-cols-2 lg:grid-cols-3',
	pair: 'grid items-start gap-16 lg:grid-cols-2',
	stack: 'flex flex-col gap-10',
	art: 'aspect-4/3 w-full text-fg',
};

function react(o: Outline): Record<string, string> {
	const imports = new Map<string, string>();
	const draw = (p: Part, depth: number): string => {
		const pad = '  '.repeat(depth);
		if ('list' in p) return `${pad}<ul className="flex flex-col gap-2 type-ui text-fg">\n${p.list.map((x) => `${pad}  <li>{${JSON.stringify(x)}}</li>`).join('\n')}\n${pad}</ul>`;
		if ('box' in p) return `${pad}<div className="${CLASS[p.box]}">\n${p.kids.map((k) => draw(k, depth + 1)).join('\n')}\n${pad}</div>`;
		imports.set(p.c, `@/components/${p.group}/${p.c}`);
		const slotted = (p.kids ?? []).filter((k): k is Node => 'c' in k && k.slot === 'actions');
		const kids = (p.kids ?? []).filter((k) => !slotted.includes(k as Node));
		const props = Object.entries(p.props).map(([k, v]) => (v === true ? ` ${k}` : ` ${k}={${JSON.stringify(v)}}`)).join('') + (p.look ? ` className="${p.look}"` : '') + (slotted.length ? ` actions={${slotted.map((k) => draw(k, 0)).join('')}}` : '');
		if (p.words) return `${pad}<${p.c}${props}>{${JSON.stringify(p.words)}}</${p.c}>`;
		if (!kids.length) return `${pad}<${p.c}${props} />`;
		return `${pad}<${p.c}${props}>\n${kids.map((k) => draw(k, depth + 1)).join('\n')}\n${pad}</${p.c}>`;
	};
	const parts = blocksOf(o).map((b) => {
		const inner = b.parts.map((p) => draw(p, b.bare && !b.ground ? 3 : 4)).join('\n');
		if (b.bare && !b.ground) return inner;
		return `      <section className="${[b.ground ? `bg-${b.ground}` : '', b.bare ? 'pt-10' : 'py-(--ds-layout-section)'].filter(Boolean).join(' ')}">\n${inner}\n      </section>`;
	});
	const meta = o.title ? `export const metadata = { title: ${JSON.stringify(o.title)} }\n\n` : '';
	return { 'page.tsx': `${[...imports].map(([name, path]) => `import { ${name} } from '${path}'`).join('\n')}\n\n${meta}export default function Page() {\n  return (\n    <main className="w-full overflow-hidden bg-surface text-fg">\n${parts.join('\n')}\n    </main>\n  )\n}\n` };
}

const RULES = `body { margin: 0; background: var(--ds-color-surface); color: var(--ds-color-fg); font: var(--ds-font-weight-regular) var(--ds-text-body) / var(--ds-text-body-leading) var(--ds-font-text) }
main { overflow: hidden }
.section { padding-block: var(--ds-layout-section) }
.dusk { background: var(--ds-gradient-dusk) }
.close { background: var(--ds-gradient-close) }
.foot { padding-block: 40px 0; background: var(--ds-gradient-foot) }
.wrap { box-sizing: border-box; width: 100%; max-width: var(--ds-layout-page); margin-inline: auto; padding-inline: var(--ds-layout-gutter) }
.wide { width: 100%; max-width: var(--ds-layout-page-wide); margin: 32px auto 0 }
.grid { display: grid; gap: 16px; margin-top: 40px; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)) }
.grid:first-child { margin-top: 0 }
.pair { display: grid; align-items: start; gap: 64px }
.stack { display: flex; flex-direction: column; gap: 40px }
.art { aspect-ratio: 4 / 3; width: 100% }
.list { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 8px; font-size: var(--ds-text-ui) }
@media (min-width: 1024px) { .pair { grid-template-columns: 1fr 1fr } }`;

function elements(o: Outline): Record<string, string> {
	const p = brand().elementPrefix;
	const base = brand().assetBase;
	const used = new Set<string>();
	const attr = (v: unknown) => esc(typeof v === 'string' ? v : JSON.stringify(v));
	const draw = (x: Part, depth: number): string => {
		const pad = '  '.repeat(depth);
		if ('list' in x) return `${pad}<ul class="list">${x.list.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
		if ('box' in x) return `${pad}<div class="${x.box}">\n${x.kids.map((k) => draw(k, depth + 1)).join('\n')}\n${pad}</div>`;
		used.add(x.el);
		const props = Object.entries(x.props).map(([k, v]) => (v === true ? ` ${k}` : ` ${k === 'title' ? 'heading' : k}="${attr(v)}"`)).join('') + (x.look ? ' style="width: 100%; height: 100%"' : '') + (x.slot ? ` slot="${x.slot}"` : '');
		const inner = x.words ? esc(x.words) : x.kids?.length ? `\n${x.kids.map((k) => draw(k, depth + 1)).join('\n')}\n${pad}` : '';
		return `${pad}<${p}-${x.el}${props}>${inner}</${p}-${x.el}>`;
	};
	const parts = blocksOf(o).map((b) => {
		if (b.bare && !b.ground) return b.parts.map((x) => draw(x, 1)).join('\n');
		return `  <section class="${b.bare ? '' : 'section '}${b.ground ?? ''}">\n`.replace(' "', '"') + `${b.parts.map((x) => draw(x, 2)).join('\n')}\n  </section>`;
	});
	const scripts = [...used].sort().map((n) => `  <script type="module" src="${base}/elements/${n}.js"></script>`).join('\n');
	return { 'index.html': shell(o, `${scripts}\n  <style>\n${RULES}\n  </style>`, parts.join('\n')) };
}

const shell = (o: Outline, headTags: string, body: string) => `<!doctype html>\n<html lang="en" data-theme="dark">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>${esc(o.title ?? brand().name)}</title>\n  <link rel="stylesheet" href="${brand().assetBase}/brand.css">\n${headTags}\n</head>\n<body>\n<main>\n${body}\n</main>\n</body>\n</html>\n`;

export async function writePage(o: Outline, flavor: string): Promise<Record<string, string>> {
	if (flavor === 'react') return react(o);
	if (flavor === 'elements') return elements(o);
	if (flavor === 'html') return plainPage(o, artOf);
	throw new Error(`Pages come as react, elements or html, not ${flavor}.`);
}
