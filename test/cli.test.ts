import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const bin = join(__dirname, '..', 'bin.js');
const run = (cwd: string, ...args: string[]) => execFileSync('node', [bin, ...args, '--cwd', cwd, '--json'], { encoding: 'utf8' });

function nuxtApp(withAlias = true) {
	const dir = mkdtempSync(join(tmpdir(), 'init-ds-'));
	writeFileSync(join(dir, 'package.json'), JSON.stringify({ dependencies: { nuxt: '4.6.0', vue: '3.5.43', 'lucide-vue-next': '^0.479.0' }, devDependencies: { tailwindcss: '^4.2.2', '@tailwindcss/vite': '^4.2.2' } }));
	writeFileSync(join(dir, withAlias ? 'nuxt.config.ts' : 'vite.config.ts'), withAlias ? "export default defineNuxtConfig({ css: ['~/assets/css/main.css'] })\n" : 'export default {}\n');
	mkdirSync(join(dir, withAlias ? 'app/assets/css' : 'src'), { recursive: true });
	if (withAlias) writeFileSync(join(dir, 'app/assets/css/main.css'), '@import "tailwindcss";\n\nbody { margin: 0; }\n');
	else writeFileSync(join(dir, 'src/style.css'), '@import "tailwindcss";\n');
	return dir;
}

function reactApp(withAlias = true) {
	const dir = mkdtempSync(join(tmpdir(), 'init-ds-'));
	if (withAlias) {
		writeFileSync(join(dir, 'package.json'), JSON.stringify({ dependencies: { next: '16.0.0', react: '19.2.0', 'react-dom': '19.2.0', 'lucide-react': '0.479.0' }, devDependencies: { tailwindcss: '^4.2.2', '@tailwindcss/postcss': '^4.2.2' } }));
		mkdirSync(join(dir, 'app'));
		writeFileSync(join(dir, 'app/globals.css'), '@import "tailwindcss";\n');
		writeFileSync(join(dir, 'app/layout.tsx'), "import './globals.css'\nexport default function Layout({ children }: { children: React.ReactNode }) { return <html><body>{children}</body></html> }\n");
		writeFileSync(join(dir, 'tsconfig.json'), JSON.stringify({ compilerOptions: { paths: { '@/*': ['./*'] } } }));
	} else {
		writeFileSync(join(dir, 'package.json'), JSON.stringify({ dependencies: { react: '19.2.0', 'react-dom': '19.2.0', 'lucide-react': '0.479.0' }, devDependencies: { vite: '^7.1.12', tailwindcss: '^4.2.2', '@tailwindcss/vite': '^4.2.2' } }));
		writeFileSync(join(dir, 'vite.config.ts'), 'export default {}\n');
		mkdirSync(join(dir, 'src'));
		writeFileSync(join(dir, 'src/main.tsx'), "import './index.css'\n");
		writeFileSync(join(dir, 'src/index.css'), '@import "tailwindcss";\n');
	}
	return dir;
}

describe('cli', () => {
	it('lists items', () => {
		const out = JSON.parse(run(mkdtempSync(join(tmpdir(), 'init-ds-')), 'list'));
		expect(out.items.map((i: { name: string }) => i.name)).toContain('button');
	});
	it('init installs the stylesheet after tailwind, the fonts and the contract', () => {
		const dir = nuxtApp();
		run(dir, 'init');
		const css = readFileSync(join(dir, 'app/assets/css/main.css'), 'utf8');
		expect(css.indexOf('@import "tailwindcss"')).toBeLessThan(css.indexOf('./init-ds/brand.css'));
		expect(css).toContain('@import "./init-ds/theme.css";');
		expect(existsSync(join(dir, 'app/assets/css/init-ds/theme.css'))).toBe(true);
		for (const f of ['DMSans.woff2', 'DMSans-400.woff2', 'DMSans-500.woff2', 'DMMono.woff2', 'licenses/README.md']) expect(existsSync(join(dir, 'public/init-ds/fonts', f)), f).toBe(true);
		expect(existsSync(join(dir, 'public/init-ds/logo/horizontal-color.svg'))).toBe(true);
		expect(readFileSync(join(dir, 'AGENTS.md'), 'utf8')).toContain('ds:contract:start');
		run(dir, 'init');
		expect(readFileSync(join(dir, 'app/assets/css/main.css'), 'utf8')).toBe(css);
	});
	it('init replaces fonts and logos an older version left, nested files included, and then changes nothing', () => {
		const dir = nuxtApp();
		run(dir, 'init');
		const files = ['logo/mark-color.svg', 'fonts/DMSans.woff2', 'fonts/licenses/README.md'].map((f) => join(dir, 'public/init-ds', f));
		const shipped = files.map((f) => readFileSync(f));
		for (const [i, f] of files.entries()) {
			writeFileSync(f, 'an older file');
			run(dir, 'init', '--dry-run');
			expect(readFileSync(f, 'utf8')).toBe('an older file');
			expect(JSON.parse(run(dir, 'init')).writes).toEqual([`public/init-ds/${f.includes('/logo/') ? 'logo' : 'fonts'}`]);
			expect(readFileSync(f).equals(shipped[i]!)).toBe(true);
		}
		expect(JSON.parse(run(dir, 'init')).writes).toEqual([]);
	});
	it('add copies a React item with what it requires, imports through the app alias', () => {
		const dir = reactApp();
		const out = JSON.parse(run(dir, 'add', 'site-header', '--no-install'));
		expect(out.flavor).toBe('react');
		expect(out.items).toEqual(['button', 'logo', 'site-header']);
		for (const f of ['components/site/SiteHeader.tsx', 'components/visuals/Logo.tsx', 'lib/logos.ts', 'lib/cn.ts']) expect(existsSync(join(dir, f)), f).toBe(true);
		const bar = readFileSync(join(dir, 'components/site/SiteHeader.tsx'), 'utf8');
		expect(bar).toContain("from '@/components/visuals/Logo'");
		expect(bar).not.toContain('@/react/');
		expect(existsSync(join(dir, 'app/init-ds/brand.css'))).toBe(true);
	});
	it('add brings the framework-free generator a visual imports, and rewrites @/ imports when the app has no alias', () => {
		const dir = reactApp(false);
		run(dir, 'add', 'ribbon', 'logo', '--no-install');
		for (const f of ['src/components/visuals/Ribbon.tsx', 'src/components/visuals/Logo.tsx', 'src/lib/ribbon.ts', 'src/lib/pulse.ts', 'src/lib/logos.ts']) expect(existsSync(join(dir, f)), f).toBe(true);
		expect(readFileSync(join(dir, 'src/components/visuals/Ribbon.tsx'), 'utf8')).toContain("from '../../lib/ribbon'");
	});
	it('add gives a Vue app the web components, with Vue told the tags are custom elements', () => {
		const dir = nuxtApp();
		const out = JSON.parse(run(dir, 'add', 'button', '--no-install'));
		expect(out.flavor).toBe('elements');
		expect(existsSync(join(dir, 'public/init-ds/elements/button.js'))).toBe(true);
		expect(existsSync(join(dir, 'public/init-ds/elements/shared.js'))).toBe(true);
		expect(readFileSync(join(dir, 'nuxt.config.ts'), 'utf8')).toContain("isCustomElement: (tag) => tag.startsWith('init-')");
	});
	it('add copies a page template with its copy file and every item it is built from', () => {
		const dir = reactApp();
		const out = JSON.parse(run(dir, 'add', 'home-page', '--no-install'));
		expect(out.flavor).toBe('react');
		for (const item of ['home-page', 'cause-figure', 'site-footer', 'hero', 'ribbon', 'stamp-row', 'thread-art', 'app-window', 'logo']) expect(out.items, item).toContain(item);
		for (const f of ['components/pages/HomePage.tsx', 'lib/pages/home.ts', 'lib/thread-art.ts', 'components/site/Hero.tsx', 'components/visuals/Ribbon.tsx']) expect(existsSync(join(dir, f)), f).toBe(true);
		const page = readFileSync(join(dir, 'components/pages/HomePage.tsx'), 'utf8');
		expect(page).toContain("from '@/lib/pages/home'");
		expect(page).not.toContain('@/react/');
	});
	it('add copies the chat page with the parts it is built from', () => {
		const dir = reactApp();
		const out = JSON.parse(run(dir, 'add', 'chat-page', 'decision-card', '--no-install'));
		for (const item of ['chat-page', 'app-rail', 'composer', 'page-header', 'status-badge', 'button', 'decision-card']) expect(out.items, item).toContain(item);
		for (const f of ['components/pages/ChatPage.tsx', 'lib/pages/app.ts', 'components/product/Composer.tsx', 'components/product/DecisionCard.tsx']) expect(existsSync(join(dir, f)), f).toBe(true);
	});
	it('add gives a Vue app a page template as one web component and the elements it renders', () => {
		const dir = nuxtApp();
		const out = JSON.parse(run(dir, 'add', 'tickets-page', '--no-install'));
		expect(out.flavor).toBe('elements');
		for (const f of ['tickets-page', 'button', 'table']) expect(existsSync(join(dir, `public/init-ds/elements/${f}.js`)), f).toBe(true);
	});
	it('manifest lists the page templates and blocks with the command that adds each', () => {
		const doc = JSON.parse(run(mkdtempSync(join(tmpdir(), 'init-ds-')), 'manifest'));
		const docs = join(__dirname, '..', 'registry', 'docs');
		const inGroup = (group: string) => readdirSync(docs).filter((f) => new RegExp(`^group: ${group}$`, 'm').test(readFileSync(join(docs, f), 'utf8'))).map((f) => f.replace(/\.md$/, '')).sort();
		expect(doc.pages.map((p: { name: string }) => p.name).sort()).toEqual(inGroup('pages'));
		expect(doc.blocks.map((b: { name: string }) => b.name).sort()).toEqual(inGroup('blocks'));
		expect(doc.pages.find((p: { name: string }) => p.name === 'home-page').add).toBe('init-ds add home-page');
		expect(doc.groups.map((g: { id: string }) => g.id)).toEqual(expect.arrayContaining(['pages', 'site', 'visuals']));
	});
	it('check exits 1 on findings and 0 when clean', () => {
		const dir = nuxtApp();
		writeFileSync(join(dir, 'app/bad.vue'), '<template><div class="bg-red-500 transition-all" /></template>\n');
		let code = 0;
		try { run(dir, 'check', 'app/bad.vue'); } catch (e) { code = (e as { status: number }).status; }
		expect(code).toBe(1);
		writeFileSync(join(dir, 'app/good.vue'), '<template><div class="bg-surface text-fg" /></template>\n');
		expect(JSON.parse(run(dir, 'check', 'app/good.vue')).findings).toEqual([]);
	});
	it('installs a Tailwind 3 app with a preset wired into its config (it used to refuse)', () => {
		const dir = mkdtempSync(join(tmpdir(), 'init-ds-'));
		writeFileSync(join(dir, 'package.json'), JSON.stringify({ dependencies: { vue: '3.5.43' }, devDependencies: { tailwindcss: '^3.4.17' } }));
		mkdirSync(join(dir, 'src'));
		writeFileSync(join(dir, 'src/main.ts'), "import './style.css'\n");
		writeFileSync(join(dir, 'src/style.css'), '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n');
		writeFileSync(join(dir, 'tailwind.config.js'), "/** @type {import('tailwindcss').Config} */\nmodule.exports = {\n  content: ['./src/**/*.{vue,ts}'],\n  theme: { extend: {} },\n  plugins: [],\n};\n");
		run(dir, 'init');
		const css = readFileSync(join(dir, 'src/style.css'), 'utf8');
		expect(css.startsWith('@import "./init-ds/brand.css";\n@tailwind base;')).toBe(true);
		expect(readFileSync(join(dir, 'tailwind.config.js'), 'utf8')).toContain("presets: [require('./src/init-ds/tailwind-preset.cjs')]");
		const preset = readFileSync(join(dir, 'src/init-ds/tailwind-preset.cjs'), 'utf8');
		expect(preset).toContain('"surface"');
		expect(preset).toContain("addVariant('pointer-coarse'");
		expect(preset).toContain('var(--ds-scope-fontFamily-sans)');
		const once = readFileSync(join(dir, 'tailwind.config.js'), 'utf8');
		run(dir, 'init');
		expect(readFileSync(join(dir, 'tailwind.config.js'), 'utf8')).toBe(once);
	});
	it("installs with the workspace's package manager when the app sits in a monorepo", () => {
		const root = mkdtempSync(join(tmpdir(), 'init-ds-'));
		writeFileSync(join(root, 'package.json'), JSON.stringify({ private: true, workspaces: ['apps/*'] }));
		writeFileSync(join(root, 'pnpm-lock.yaml'), 'lockfileVersion: 9\n');
		mkdirSync(join(root, 'apps/web/src'), { recursive: true });
		writeFileSync(join(root, 'apps/web/package.json'), JSON.stringify({ dependencies: { vue: '3.5.43' }, devDependencies: { tailwindcss: '^4.2.2' } }));
		const out = JSON.parse(run(join(root, 'apps/web'), 'info'));
		expect(out.packageManager).toBe('pnpm');
	});
});
