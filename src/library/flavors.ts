import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, posix } from 'node:path';
import { brand, elementPrefix } from '../lib/brand.js';
import { type Flavor, type Project, flavorOf } from './project.js';
import { type RegistryItem, readModule } from './registry.js';
import { elementTypes, narrowManifest } from './element-types.js';
import { staticHref } from '../install/stylesheets.js';

export const FLAVORS: Flavor[] = ['react', 'elements'];

export function chooseFlavor(project: Project | undefined, override?: string): Flavor {
	if (override) {
		const f = override.toLowerCase().replace(/^web-?components?$|^wc$|^custom-?elements$/, 'elements');
		if (!FLAVORS.includes(f as Flavor)) throw new Error(`--framework takes react or elements (web components), not \`${override}\`.`);
		return f as Flavor;
	}
	return project ? flavorOf(project.framework) : 'react';
}

export function flavorProblem(project: Project, flavor: Flavor): string | undefined {
	if (flavor === 'elements' || project.tailwind) return undefined;
	return `This app has no Tailwind, and the React components are styled with the theme's Tailwind utilities. Nothing was written. Pass --framework elements for the web components (they carry their own styles and work in React), or install Tailwind 4 and run this again.`;
}

export function appFlavor(project: Project | undefined, override?: string): Flavor {
	const f = chooseFlavor(project, override);
	return !override && project && flavorProblem(project, f) ? 'elements' : f;
}

export function aliasOf(project: Project): string | undefined {
	if (project.framework === 'nuxt') return '@/';
	if (project.framework === 'sveltekit') return '$lib/';
	const src = project.srcDir === '.' ? '' : project.srcDir;
	for (const f of ['tsconfig.json', 'tsconfig.app.json', 'jsconfig.json']) {
		let text = '';
		try {
			text = readFileSync(join(project.root, f), 'utf8');
		} catch {
			continue;
		}
		for (const m of text.matchAll(/"([@~#$][\w-]*\/)\*"\s*:\s*\[\s*"\.?\/?([^"*]*)\*?"/g)) {
			const target = m[2].replace(/\/$/, '');
			if (target === src || (target === '' && src === '')) return m[1];
		}
	}
	return project.alias ? '@/' : undefined;
}

function relativeSpec(fromPlaced: string, toPlaced: string) {
	let rel = posix.relative(posix.dirname(fromPlaced), toPlaced);
	if (!rel.startsWith('.')) rel = `./${rel}`;
	return rel;
}

const srcJoin = (project: Project, path: string) => (project.srcDir === '.' ? path : posix.join(project.srcDir, path));

export const reactPath = (project: Project, f: { path: string; target?: string }) => f.target ?? srcJoin(project, f.path.replace(/^(registry\/)?react\//, ''));

export function reactContent(project: Project, item: { path: string; target?: string }, content: string, siblings: { path: string; target?: string }[] = []) {
	const alias = aliasOf(project);
	const here = reactPath(project, item);
	return content.replace(/(['"])@\/(?:react\/)?((?:components|hooks|lib)\/[^'"]+)\1/g, (_, q: string, rest: string) => {
		const sib = siblings.find((s) => s.path.replace(/^(registry\/)?react\//, '').replace(/\.(tsx|ts|jsx|js)$/, '') === rest.replace(/\.(tsx|ts|jsx|js)$/, ''));
		if (!sib?.target && alias && alias !== '$lib/') return `${q}${alias}${rest}${q}`;
		const to = sib ? reactPath(project, sib).replace(/\.(tsx|ts|jsx|js)$/, '') : srcJoin(project, rest);
		return `${q}${relativeSpec(here, to)}${q}`;
	});
}

export function elementsDir(project: Project) {
	const base = brand().assetBase.replace(/^\//, '');
	const publicRoot = project.publicDir === '.' ? '' : `${project.publicDir}/`;
	return { dir: `${publicRoot}${base}/elements`, url: `${project.publicUrl}/${base}/elements` };
}

export type Placed = { path: string; content: string; library: string; generated?: boolean; prebuilt?: boolean };

export const elementTypesPath = (project: Project) => srcJoin(project, `${brand().bin}/elements.d.ts`);

export async function placedFiles(project: Project, items: RegistryItem[], flavor: Flavor): Promise<Placed[]> {
	const out: Placed[] = [];
	if (flavor === 'react') {
		const all = items.flatMap((i) => i.flavors?.react?.files ?? []);
		for (const f of all) out.push({ path: reactPath(project, f), content: reactContent(project, f, f.content, all), library: f.path });
		return out;
	}
	const { dir } = elementsDir(project);
	const seen = new Set<string>();
	const queue = items.flatMap((i) => i.flavors?.elements?.modules ?? []);
	while (queue.length) {
		const mod = queue.shift()!.replace(/^\/+/, '');
		if (seen.has(mod)) continue;
		seen.add(mod);
		const content = await readModule(mod);
		const name = mod.replace(/^elements\//, '');
		out.push({ path: posix.join(dir, name), content, library: mod, prebuilt: true });
		for (const m of content.matchAll(/(?:\bimport\s*(?:[\w*{}\s,]+\s*from\s*)?|\bimport\s*\(\s*|\bexport\s*[\w*{}\s,]+\s*from\s*)['"](\.{1,2}\/[^'"]+)['"]/g)) queue.push(posix.normalize(posix.join(posix.dirname(mod), m[1])));
	}
	const names = new Set([...seen].map((m) => m.replace(/^elements\//, '').replace(/\.js$/, '')));
	try {
		for (const f of readdirSync(join(project.root, dir))) if (f.endsWith('.js')) names.add(f.replace(/\.js$/, ''));
	} catch {}
	const typed: { name: string; dts: string }[] = [];
	for (const name of [...names].sort()) {
		try {
			typed.push({ name, dts: await readModule(`elements/${name}.d.ts`) });
		} catch {
		}
	}
	try {
		out.push({ path: posix.join(dir, 'custom-elements.json'), content: narrowManifest(await readModule('elements/custom-elements.json'), [...names].map((n) => `${n}.js`)), library: 'elements/custom-elements.json', generated: true });
	} catch {}
	if (project.typescript && typed.length) out.push({ path: elementTypesPath(project), content: elementTypes(project, typed), library: 'elements/*.d.ts', generated: true });
	return out;
}

export function tagModules(item: RegistryItem): string[] {
	const f = item.flavors?.elements;
	if (!f) return [];
	const prefix = `${elementPrefix()}-`;
	const tags = f.tags?.length ? f.tags : f.tag ? [f.tag] : [];
	const own = tags.map((t) => `elements/${t.replace(prefix, '')}.js`).filter((m) => f.modules.some((x) => x.replace(/^\/+/, '') === m));
	return own.length ? own : f.modules.filter((m) => !/(chunk|shared|lib)[-./]/.test(m.split('/').pop() ?? '')).slice(0, 1);
}

export function scriptLines(project: Project, items: RegistryItem[]) {
	const { dir } = elementsDir(project);
	const under = project.framework === 'django' ? dir.replace(new RegExp(`^${project.publicDir}/`), '') : undefined;
	return [...new Set(items.flatMap(tagModules))].map((m) => {
		const file = m.replace(/^\/?elements\//, '');
		return `<script type="module" src="${under ? staticHref(project, `${under}/${file}`) : `${elementsDir(project).url}/${file}`}"></script>`;
	});
}

export const present = (root: string, rel: string) => existsSync(join(root, rel));
