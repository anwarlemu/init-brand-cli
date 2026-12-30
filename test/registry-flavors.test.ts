import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { createServer, type Server } from 'node:http';
import { extname, join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { builtModule, elementPath, exampleNeedsUseClient, gluedInterpolation, needsUseClient } from '../scripts/registry-flavors.ts';
import { explainBuildError } from '../scripts/build-elements.mjs';

const root = join(__dirname, '..');
const read = (p: string) => readFileSync(join(root, p), 'utf8');
const json = (p: string) => JSON.parse(read(p));
const brand = json('brand/brand.json');
const prefix = brand.elementPrefix as string;

describe('registry flavors: files', () => {
	it('maps each React component to its element file by name; hooks and lib files have none', () => {
		expect(elementPath('react/components/ui/Button.tsx')).toBe('elements/components/ui/button.ts');
		expect(elementPath('react/components/site/SiteHeader.tsx')).toBe('elements/components/site/site-header.ts');
		expect(elementPath('react/components/visuals/ThreadArt.tsx')).toBe('elements/components/visuals/thread-art.ts');
		expect(elementPath('react/hooks/useControllable.ts')).toBeUndefined();
		expect(elementPath('lib/ribbon.ts')).toBeUndefined();
	});
	it('catches a class name glued to an interpolation, which Tailwind cannot scan', () => {
		expect(gluedInterpolation('class=${`border bg-surface${this.framed ? " outline" : ""}`}')).toBeTruthy();
		expect(gluedInterpolation("const id = `card-${n}`; const s = `translateX(${x}px)`; `${a}${b}`")).toBeUndefined();
		expect(gluedInterpolation('<div className={cn("p-2", `bg-surface${x}`)} />')).toBeTruthy();
		expect(gluedInterpolation("icon(X, 'x', { class: `shrink-0 text-fg${muted}` })")).toBeTruthy();
	});
	it('looks for glued classes in class lists only, not in comments, keys or SVG paths', () => {
		expect(gluedInterpolation('<path d={`M0 0h${w}v${h}`} key={`row${i}`} /> // width${x}')).toBeUndefined();
		expect(gluedInterpolation('<i class=${`ds-${kind} text-fg`}>')).toBeUndefined();
	});
	it("asks for 'use client' where a React file uses hooks, not for useId alone", () => {
		expect(needsUseClient("const [a] = useState(0)")).toBe(true);
		expect(needsUseClient('const pop = usePopover({})')).toBe(true);
		expect(needsUseClient('const id = useId()')).toBe(false);
		expect(needsUseClient('// useState( in a comment\nexport const x = 1')).toBe(false);
	});
});

describe('registry flavors: a failed element build', () => {
	it('reports a module that was not built instead of crashing', () => {
		const dir = mkdtempSync(join(tmpdir(), 'ds-elements-'));
		try {
			const failures: string[] = [];
			expect(builtModule(dir, 'command-palette', 'command-palette', (m) => failures.push(m))).toBeUndefined();
			expect(failures).toEqual(['command-palette: elements/command-palette.js was not built (see the elements error above for why)']);
			writeFileSync(join(dir, 'tooltip.js'), 'export {}');
			expect(builtModule(dir, 'tooltip', 'tooltip', (m) => failures.push(m))).toBe('export {}');
			expect(failures).toHaveLength(1);
		} finally {
			rmSync(dir, { recursive: true, force: true });
		}
	});
	it('names the shared chunk when an element imports what it does not export', () => {
		const esbuild = 'Build failed with 1 error:\nshared:all:1:9: ERROR: No matching export in "shared:all" for import "unsafeHTML"';
		expect(explainBuildError('elements/components/product/command-palette.ts', esbuild)).toBe('elements: elements/components/product/command-palette.ts: imports unsafeHTML, which the shared chunk does not export; add it to registry/elements/lib/index.ts');
		expect(explainBuildError('elements/components/ui/card.ts', 'Could not resolve "x"')).toBe('elements: elements/components/ui/card.ts: Could not resolve "x"');
	});
});

describe('registry flavors: output', () => {
	const index = json('apps/www/public/r/index.json');
	const ALL = ['button', 'card', 'input', 'logo', 'ribbon', 'table', 'site-header', 'toggle-group', 'home-page'];
	it('lists each item with its flavors (React, the source, and web components) and reports the coverage', () => {
		expect(index.elementPrefix).toBe(prefix);
		expect(index.coverage.total).toBe(index.items.length);
		expect(index.coverage.react).toBe(index.items.length);
		expect(index.coverage.vue).toBeUndefined();
		expect(index.coverage.elements).toBe(index.items.filter((i: { flavors: string[] }) => i.flavors.includes('elements')).length);
		for (const name of ALL) expect(index.items.find((i: { name: string }) => i.name === name).flavors, name).toEqual(['react', 'elements']);
	});
	it("carries each flavor in the item's JSON, React files at the top", () => {
		const button = json('apps/www/public/r/button.json');
		expect(button.files.map((f: { path: string }) => f.path)).toEqual(expect.arrayContaining(['react/components/ui/Button.tsx', 'react/lib/cn.ts']));
		expect(button.examples.map((e: { path: string }) => e.path)).toContain('react/examples/button/Variants.tsx');
		const react = button.flavors.react;
		expect(react.files.map((f: { path: string }) => f.path)).toEqual(expect.arrayContaining(['react/components/ui/Button.tsx', 'react/lib/cn.ts']));
		expect(react.examples.map((e: { name: string }) => e.name)).toEqual(button.examples.map((e: { name: string }) => e.name));
		const api = react.api.components.find((c: { name: string }) => c.name === 'Button');
		expect(api.props.find((p: { name: string }) => p.name === 'variant')).toMatchObject({ type: 'ButtonVariant', required: false, default: "'primary'" });
		const el = button.flavors.elements;
		expect(el.tag).toBe(`${prefix}-button`);
		expect(el.tags).toEqual([`${prefix}-button`]);
		expect(el.modules[0]).toBe('elements/shared.js');
		for (const m of el.modules) expect(existsSync(join(root, 'apps/www/public', m)), m).toBe(true);
		const sizes = el.examples.find((e: { name: string }) => e.name === 'Sizes');
		expect(sizes.content).toContain('<svg');
		expect(sizes.content).not.toContain('data-icon');
	});
	it('asks for use client on an example that writes an event handler', () => {
		const ex = "export default function A() { return <Toast onDismiss={() => {}} /> }";
		expect(exampleNeedsUseClient('react/examples/toast/Notes.tsx', ex)).toBe(true);
		expect(exampleNeedsUseClient('react/examples/toast/Notes.tsx', `'use client'\n${ex}`)).toBe(false);
		expect(exampleNeedsUseClient('react/components/ui/Toast.tsx', ex)).toBe(false);
	});
	it('expands an example icon whatever attribute comes before data-icon', async () => {
		const { expandIcons } = await import('../scripts/build-elements.mjs');
		const out = await expandIcons('<i slot="start" data-icon="magnifying-glass" data-size="16" aria-hidden="true"></i>');
		expect(out).toContain('<svg');
		expect(out).toContain('slot="start"');
		expect(out).toContain('width="16"');
		expect(out).not.toContain('data-icon');
	});
	it('records what an item requires in each flavor, and the modules its examples load', () => {
		const bar = json('apps/www/public/r/site-header.json');
		expect(bar.requires).toEqual(['button', 'logo']);
		expect(bar.flavors.elements.registryDependencies).toEqual(['button', 'logo']);
		expect(bar.flavors.elements.modules).toEqual(expect.arrayContaining(['elements/shared.js', 'elements/site-header.js', 'elements/logo.js', 'elements/button.js']));
		const chat = json('apps/www/public/r/chat-page.json');
		expect(chat.flavors.react.files.map((f: { path: string }) => f.path)).toContain('react/components/pages/ChatPage.tsx');
		expect(chat.requires).toEqual(expect.arrayContaining(['app-rail', 'composer', 'page-header']));
		expect(chat.requires).not.toContain('home-page');
		expect(json('apps/www/public/r/ribbon.json').requires).toEqual([]);
	});
	it('writes shadcn-style registries for React (imports rewritten to the app) and for elements (modules as files)', () => {
		const react = json('apps/www/public/r/react/site-header.json');
		expect(react.$schema).toContain('registry-item.json');
		const file = react.files.find((f: { path: string }) => f.path === 'components/site/SiteHeader.tsx');
		expect(file.content).toContain("from '@/components/visuals/Logo'");
		expect(file.content).not.toContain('@/react/');
		expect(react.registryDependencies).toEqual([`${brand.registryHost ?? brand.registryUrl}/r/react/button.json`, `${brand.registryHost ?? brand.registryUrl}/r/react/logo.json`]);
		const ribbon = json('apps/www/public/r/react/ribbon.json');
		expect(ribbon.files.find((f: { path: string }) => f.path === 'lib/ribbon.ts').type).toBe('registry:lib');
		expect(ribbon.files.find((f: { path: string }) => f.path === 'components/visuals/Ribbon.tsx').content).toContain("from '@/lib/ribbon'");
		const elements = json('apps/www/public/r/elements/button.json');
		const shared = elements.files.find((f: { path: string }) => f.path === 'elements/shared.js');
		expect(shared.target).toBe(`public${brand.assetBase}/elements/shared.js`);
		expect(shared.content).toBe(read('apps/www/public/elements/shared.js'));
		expect(elements.files.some((f: { path: string }) => f.path === 'elements/button.d.ts')).toBe(true);
		for (const flavor of ['react', 'elements']) expect(json(`apps/www/public/r/${flavor}/index.json`).items.map((i: { name: string }) => i.name)).toEqual(expect.arrayContaining(ALL));
	});
	it('ships a custom elements manifest and types for every element', () => {
		const cem = json('apps/www/public/elements/custom-elements.json');
		const tags = cem.modules.map((m: { declarations: Array<{ tagName: string }> }) => m.declarations[0].tagName);
		expect(tags).toEqual(expect.arrayContaining(ALL.map((n) => `${prefix}-${n}`)));
		const button = cem.modules.find((m: { path: string }) => m.path === 'elements/button.js').declarations[0];
		expect(button.attributes.map((a: { name: string }) => a.name)).toEqual(expect.arrayContaining(['variant', 'size', 'icon', 'disabled']));
		const dts = read('apps/www/public/elements/button.d.ts');
		expect(dts).toContain(`'${prefix}-button': Button;`);
		expect(dts).toContain("export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'inverse'");
		expect(read('apps/www/public/elements/input.d.ts')).toContain('export type InputSize = "sm" | "md" | "lg"');
		expect(read('apps/www/public/elements/logo.d.ts')).toMatch(/export type LogoVariant = 'mark' \| 'horizontal'/);
	});
	it("keeps the host's inherited type: preflight's :host font reset is gone, and Tailwind's @property rules are registered from script", () => {
		const shared = read('apps/www/public/elements/shared.js');
		expect(shared).not.toMatch(/html,\s*:host\s*\{/);
		expect(shared).toContain(':host{display:contents}');
		for (const m of ['button', 'site-header', 'ribbon']) expect(read(`apps/www/public/elements/${m}.js`), m).not.toContain('@property');
		expect(shared).toContain('--tw-border-style');
	});
});

describe('registry flavors: element types', () => {
	const dir = join(root, 'apps', 'www', 'public', 'elements');
	it('every generated .d.ts and every type in custom-elements.json compiles, strict, with nothing but the DOM', async () => {
		const ts = (await import('typescript')).default;
		const out = mkdtempSync(join(tmpdir(), 'init-dts-'));
		const files: string[] = [];
		const dtsNames = readdirSync(dir).filter((f) => f.endsWith('.d.ts'));
		expect(dtsNames.length).toBeGreaterThanOrEqual(7);
		for (const f of dtsNames) {
			const text = readFileSync(join(dir, f), 'utf8');
			writeFileSync(join(out, f), text);
			files.push(join(out, f));
		}
		const manifest = JSON.parse(readFileSync(join(dir, 'custom-elements.json'), 'utf8'));
		for (const mod of manifest.modules) {
			const name = mod.path.replace(/^elements\//, '').replace(/\.js$/, '');
			const own = readFileSync(join(dir, `${name}.d.ts`), 'utf8').replace(/declare global\s*\{[\s\S]*$/, '');
			const types: string[] = [];
			for (const d of mod.declarations) for (const m of d.members ?? []) {
				if (m.type?.text) types.push(m.type.text);
				if (m.return?.type?.text) types.push(m.return.type.text);
				for (const p of m.parameters ?? []) if (p.type?.text) types.push(p.type.text);
			}
			const check = join(out, `${name}.manifest.ts`);
			writeFileSync(check, `${own}\n${types.map((t, i) => `export type Manifest${i} = ${t}`).join('\n')}\n`);
			files.push(check);
		}
		const program = ts.createProgram(files, { strict: true, noEmit: true, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, lib: ['lib.es2022.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'], types: [], skipLibCheck: false });
		const errors = ts.getPreEmitDiagnostics(program).map((d) => `${d.file ? d.file.fileName.replace(out, '') : ''}: ${ts.flattenDiagnosticMessageText(d.messageText, ' ')}`);
		expect(errors).toEqual([]);
		for (const field of ['input']) {
			const text = readFileSync(join(dir, `${field}.d.ts`), 'utf8');
			expect(text, field).toContain('checkValidity(): boolean;');
			expect(text, field).toContain('readonly validity: ValidityState;');
		}
		for (const f of dtsNames) expect(readFileSync(join(dir, f), 'utf8')).not.toMatch(/^\s*(const|function|static|render\(|return )/m);
		expect(JSON.stringify(manifest)).not.toContain('"text":"array"');
	});
});

const CHROME = process.env.PARITY_CHROMIUM ?? join(homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-arm64/chrome-headless-shell');
describe.skipIf(!existsSync(CHROME))('registry flavors: elements in a browser', () => {
	let server: Server;
	let base = '';
	const page = `<!doctype html><html><head><link rel="stylesheet" href="/brand.css"></head><body>
<form id="f">
  <${prefix}-input name="org" value="Acme" aria-label="org"></${prefix}-input>
  <${prefix}-button type="submit" id="go">Save</${prefix}-button>
</form>
<${prefix}-toggle-group id="bar" label="Teams" options='["Access","Devices","Servers"]'></${prefix}-toggle-group>
<fieldset id="fs"><${prefix}-input id="own" name="own" disabled aria-label="own"></${prefix}-input><${prefix}-input id="free" name="free" aria-label="free"></${prefix}-input></fieldset>
<div data-theme="light" id="light"><${prefix}-button id="day">Day</${prefix}-button></div>
<${prefix}-site-footer id="bad-json" links='[not json'></${prefix}-site-footer>
<${prefix}-site-footer id="as-text"></${prefix}-site-footer>
<${prefix}-ribbon id="light-el" still style="display:block;position:relative;width:320px;height:200px"></${prefix}-ribbon>
<${prefix}-button id="link-off" href="#off" disabled>Pay</${prefix}-button><${prefix}-button id="link-on" href="#on">Pay</${prefix}-button>
<${prefix}-menu-item id="row-off" href="#off" disabled>Open</${prefix}-menu-item><${prefix}-menu-item id="row-on" href="#on">Open</${prefix}-menu-item>
<form id="v"><${prefix}-input id="v-input" name="name" required aria-label="name"></${prefix}-input><${prefix}-button type="submit">Send</${prefix}-button></form>
<script type="module">
  ${['shared', 'input', 'button', 'toggle-group', 'site-footer', 'ribbon', 'menu-item'].map((m) => `import '/elements/${m}.js'`).join('\n  ')}
  window.ready = true
</script></body></html>`;
	beforeAll(async () => {
		server = createServer((req, res) => {
			const url = (req.url ?? '/').split('?')[0];
			const file = url === '/' ? null : url === '/brand.css' ? join(root, 'build/brand.css') : join(root, 'apps/www/public', url);
			if (!file) {
				res.writeHead(200, { 'content-type': 'text/html' }).end(page);
				return;
			}
			if (!existsSync(file)) {
				res.writeHead(404).end();
				return;
			}
			res.writeHead(200, { 'content-type': extname(file) === '.js' ? 'text/javascript' : extname(file) === '.css' ? 'text/css' : 'application/octet-stream' }).end(readFileSync(file));
		});
		await new Promise<void>((r) => server.listen(0, '127.0.0.1', () => r()));
		const address = server.address();
		base = `http://127.0.0.1:${typeof address === 'object' && address ? address.port : 0}`;
	});
	afterAll(() => new Promise<void>((r) => server.close(() => r())));
	const open = async () => {
		const { chromium } = await import('playwright-core');
		const browser = await chromium.launch({ executablePath: CHROME });
		const p = await browser.newPage();
		const errors: string[] = [];
		p.on('pageerror', (e) => errors.push(e.message));
		await p.goto(base, { waitUntil: 'networkidle' });
		await p.waitForFunction(() => (window as unknown as { ready?: boolean }).ready);
		await p.evaluate(() => new Promise((r) => requestAnimationFrame(r)));
		return { browser, p, errors };
	};

	it('takes part in forms, fires its events and inherits the tokens', async () => {
		const { browser, p, errors } = await open();
		try {
			expect(await p.evaluate(() => Object.fromEntries(new FormData(document.getElementById('f') as HTMLFormElement)))).toEqual({ org: 'Acme' });
			await p.evaluate(() => {
				const f = document.getElementById('f') as HTMLFormElement;
				(window as unknown as { submitted: number }).submitted = 0;
				f.addEventListener('submit', (e) => { e.preventDefault(); (window as unknown as { submitted: number }).submitted++; });
			});
			await p.locator('role=button[name="Save"]').click();
			expect(await p.evaluate(() => (window as unknown as { submitted: number }).submitted)).toBe(1);
			await p.locator('role=textbox[name="org"]').press('Enter');
			expect(await p.evaluate(() => (window as unknown as { submitted: number }).submitted)).toBe(2);
			const typed = await p.evaluate(() => new Promise<string>((resolve) => {
				const input = document.querySelector('[name="org"]') as HTMLElement & { value: string };
				input.addEventListener('input', () => resolve(input.value), { once: true });
				const inner = input.shadowRoot!.querySelector('input')!;
				inner.value = 'Acme Legal';
				inner.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
			}));
			expect(typed).toBe('Acme Legal');
			const states = await p.evaluate(async () => {
				const fs = document.getElementById('fs') as HTMLFieldSetElement;
				const read = () => ['own', 'free'].map((id) => { const el = document.getElementById(id) as HTMLElement & { disabled: boolean }; return [el.shadowRoot!.querySelector('input')!.matches(':disabled'), el.disabled]; });
				fs.disabled = true;
				await new Promise((r) => setTimeout(r, 30));
				const held = read();
				fs.disabled = false;
				await new Promise((r) => setTimeout(r, 30));
				return [held, read()];
			});
			expect(states).toEqual([[[true, true], [true, false]], [[true, true], [false, false]]]);
			await p.mouse.move(2, 2);
			await p.waitForTimeout(400);
			const [dark, light] = await p.evaluate(() => ['go', 'day'].map((id) => getComputedStyle(document.getElementById(id)!.shadowRoot!.querySelector('button')!).backgroundColor));
			expect(dark).toBe('rgb(79, 106, 174)');
			expect(light).toBe('rgb(79, 106, 174)');
			expect(errors).toEqual([]);
		} finally {
			await browser.close();
		}
	});

	it('draws a disabled link as a disabled button, in both flavors', async () => {
		const { browser, p } = await open();
		try {
			const drawn = await p.evaluate(() => ['link-off', 'link-on', 'row-off', 'row-on'].map((id) => {
				const el = document.getElementById(id)!.shadowRoot!.querySelector('button, a') as HTMLButtonElement;
				return [el.localName, el.matches(':disabled')];
			}));
			expect(drawn).toEqual([['button', true], ['a', false], ['button', true], ['a', false]]);
		} finally {
			await browser.close();
		}
		const [react, server, button, item] = await Promise.all([import('react'), import('react-dom/server'), import('../registry/react/components/ui/Button.tsx'), import('../registry/react/components/ui/MenuItem.tsx')]);
		for (const type of [button.Button, item.MenuItem]) {
			const markup = (disabled: boolean) => server.renderToStaticMarkup(react.createElement(type as never, { href: '#pay', disabled } as never, 'Pay'));
			expect(markup(true)).toMatch(/^<button [^>]*disabled/);
			expect(markup(true)).not.toContain('href');
			expect(markup(false)).toMatch(/^<a [^>]*href="#pay"/);
		}
	});
	it('picks one option per press and fires change with it', async () => {
		const { browser, p } = await open();
		try {
			await p.evaluate(() => {
				const w = window as unknown as { picked: string[] };
				w.picked = [];
				const bar = document.getElementById('bar') as HTMLElement & { value?: string };
				bar.addEventListener('change', () => w.picked.push(bar.value ?? ''));
			});
			await p.locator('role=button[name="Access"]').click();
			await p.locator('role=button[name="Servers"]').click();
			await p.waitForTimeout(50);
			expect(await p.evaluate(() => (window as unknown as { picked: string[] }).picked)).toEqual(['Access', 'Servers']);
			expect(await p.locator('role=button[name="Servers"]').getAttribute('aria-pressed')).toBe('true');
		} finally {
			await browser.close();
		}
	});

	it('submits a field whose name was set as a property, as React 19 and Vue set it', async () => {
		const { browser, p } = await open();
		try {
			const data = await p.evaluate(async (prefix) => {
				type Field = HTMLElement & { name?: string, value?: string, updateComplete: Promise<unknown> };
				const form = document.createElement('form');
				const input = document.createElement(`${prefix}-input`) as Field;
				input.name = 'ws';
				input.value = 'Acme';
				form.append(input);
				document.body.append(form);
				await input.updateComplete;
				const first = Object.fromEntries(new FormData(form));
				input.name = undefined;
				await input.updateComplete;
				return { first, after: Object.fromEntries(new FormData(form)), attr: input.hasAttribute('name') };
			}, prefix);
			expect(data).toEqual({ first: { ws: 'Acme' }, after: {}, attr: false });
		} finally {
			await browser.close();
		}
	});

	it('reads lists set as text and keeps its own when a list does not parse; the generator draws in the element', async () => {
		const { browser, p, errors } = await open();
		try {
			const out = await p.evaluate(async () => {
				type Row = HTMLElement & { links: unknown, updateComplete: Promise<unknown> };
				const text = document.getElementById('as-text') as Row;
				text.links = '[{"label": "Terms", "href": "#terms"}, {"label": "Privacy", "href": "#privacy"}]';
				await text.updateComplete;
				const bad = document.getElementById('bad-json') as Row;
				await bad.updateComplete;
				const ribbon = document.getElementById('light-el') as HTMLElement & { updateComplete: Promise<unknown> };
				await ribbon.updateComplete;
				return {
					parsed: Array.isArray(text.links),
					figures: text.shadowRoot!.querySelectorAll('li').length,
					badValue: bad.links,
					drawn: ribbon.shadowRoot!.querySelectorAll('canvas').length > 0,
				};
			});
			expect(out).toEqual({ parsed: true, figures: 2, badValue: [], drawn: true });
			expect(errors).toEqual([]);
		} finally {
			await browser.close();
		}
	});

	it("reports a field's validity: a required empty field blocks its form, shows the browser's message and takes focus", async () => {
		const { browser, p } = await open();
		try {
			type Field = HTMLElement & { validity: ValidityState, validationMessage: string, willValidate: boolean, checkValidity(): boolean, value: unknown };
			const state = await p.evaluate(() => {
				const native = Object.assign(document.createElement('input'), { required: true }).validationMessage;
				const f = document.getElementById('v-input') as unknown as Field;
				return { native, message: f.validationMessage, missing: f.validity.valueMissing, form: (document.getElementById('v') as HTMLFormElement).checkValidity() };
			});
			expect(state.form).toBe(false);
			expect(state.missing).toBe(true);
			expect(state.message).toBe(state.native);
			await p.evaluate(() => {
				const w = window as unknown as { submitted: number };
				w.submitted = 0;
				document.getElementById('v')!.addEventListener('submit', (e) => { e.preventDefault(); w.submitted++; });
			});
			await p.locator('role=button[name="Send"]').click();
			expect(await p.evaluate(() => (window as unknown as { submitted: number }).submitted)).toBe(0);
			expect(await p.evaluate(() => { let a = document.activeElement; const host = a?.id; while (a?.shadowRoot?.activeElement) a = a.shadowRoot.activeElement; return `${host} ${a?.localName}`; })).toBe('v-input input');
			await p.evaluate(async () => {
				(document.getElementById('v-input') as unknown as Field).value = 'Acme';
				await new Promise((r) => setTimeout(r, 50));
			});
			await p.locator('role=button[name="Send"]').click();
			expect(await p.evaluate(() => (window as unknown as { submitted: number }).submitted)).toBe(1);
		} finally {
			await browser.close();
		}
	});
});
