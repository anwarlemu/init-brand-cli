import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, posix, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const reg = join(root, 'registry');
const elDir = join(reg, 'elements');
export const elementsOut = join(root, 'apps', 'www', 'public', 'elements');
const brand = JSON.parse(readFileSync(join(root, 'brand', 'brand.json'), 'utf8'));
export const prefix = brand.elementPrefix;

const walk = (dir) => (existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)])) : []);
export function elementFiles() {
	return walk(join(elDir, 'components'))
		.filter((f) => f.endsWith('.ts') && !f.endsWith('.d.ts'))
		.map((file) => ({ name: basename(file, '.ts'), file, path: posix.join(...relative(reg, file).split(/[\\/]/)) }))
		.sort((a, b) => a.name.localeCompare(b.name));
}
export const tagOf = (name) => `${prefix}-${name}`;

async function tailwind() {
	const { compile, optimize } = await import('@tailwindcss/node');
	const { Scanner } = await import('@tailwindcss/oxide');
	const theme = join(root, 'build', 'theme.css');
	if (!existsSync(theme)) throw new Error('build/theme.css is missing: run `bun run build` first');
	const head = `@layer theme, base, components, utilities;\n@import "tailwindcss/theme.css" layer(theme);\n`;
	const themeImport = `@import "${theme}";\n`;
	const run = async (css, candidates) => {
		const compiler = await compile(css, { base: root, onDependency() {} });
		return compiler.build(candidates);
	};
	const candidatesOf = (text, extension) => new Scanner({ sources: [] }).scanFiles([{ content: text, extension }]);
	return {
		async base() {
			const brandBase = readFileSync(join(root, 'brand', 'base.css'), 'utf8')
				.replace(/\/\*[\s\S]*?\*\//g, '')
				.replace(/\n\s*(html|body)\s*\{[^}]*\}/g, '');
			const fade = readFileSync(join(root, 'brand', 'fade.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
			const hostFade = fade
				.replace(/@(property|keyframes)[^{]*\{(?:[^{}]|\{[^{}]*\})*\}\n?/g, '')
				.replaceAll('.fade-xy', ':host([data-fade="xy"])')
				.replaceAll('.fade-y', ':host([data-fade="y"])')
				.replaceAll('.fade-x', ':host([data-fade="x"])');
			let css = await run(`${head}@import "tailwindcss/preflight.css" layer(base);\n${themeImport}${brandBase}\n${fade}\n${hostFade}\n`, []);
			css = css.replace(/(^|\n)(\s*)html,\s*:host\s*\{/g, '$1$2html {');
			css += `\n:host { display: contents; }\n:host([hidden]) { display: none !important; }\n`;
			return css;
		},
		async element(text, extra, shared = '') {
			const candidates = candidatesOf(`${text}\n${extra}\n${shared}`, 'ts');
			const css = await run(`${head}@import "tailwindcss/utilities.css" layer(utilities);\n${themeImport}${extra}\n`, candidates);
			return css;
		},
		optimize: (css) => optimize(css, { minify: true }).code,
	};
}

function properties(css) {
	const out = new Map();
	for (const m of css.matchAll(/@property\s+(--[\w-]+)\s*\{([^}]*)\}/g)) {
		const body = m[2];
		const get = (k) => body.match(new RegExp(`${k}\\s*:\\s*([^;]+)`))?.[1]?.trim();
		const def = { name: m[1], syntax: (get('syntax') ?? '"*"').replace(/^["']|["']$/g, ''), inherits: get('inherits') === 'true' };
		const initial = get('initial-value');
		if (initial !== undefined) def.initialValue = initial;
		out.set(m[1], def);
	}
	return out;
}
const stripProperties = (css) => css.replace(/@property\s+--[\w-]+\s*\{[^}]*\}\s*/g, '').replace(/@layer properties\s*\{[\s\S]*?\n\}\n?/g, '');

const iconDir = join(root, 'node_modules', '@phosphor-icons', 'core', 'assets', 'regular');
const iconBodies = new Map();
export function iconBody(name) {
	if (!iconBodies.has(name)) {
		const file = join(iconDir, `${name}.svg`);
		if (!existsSync(file)) throw new Error(`no Phosphor icon named ${name}`);
		iconBodies.set(name, readFileSync(file, 'utf8').replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, ''));
	}
	return iconBodies.get(name);
}
export async function expandIcons(html, file = 'example') {
	return html.replace(/<i((?:\s+[\w:-]+(?:="[^"]*")?)*?)\s+data-icon="([\w-]+)"([^>]*)><\/i>/g, (_, before, name, after) => {
		const rest = `${before}${after}`;
		let body;
		try {
			body = iconBody(name);
		} catch (error) {
			throw new Error(`${file}: ${error.message}`);
		}
		const size = rest.match(/\sdata-size="([^"]*)"/)?.[1] ?? '16';
		const extra = [...rest.matchAll(/\s([\w:-]+)(?:="([^"]*)")?/g)].filter((m) => m[1] !== 'data-size').map((m) => (m[2] === undefined ? m[1] : `${m[1]}="${m[2]}"`));
		return `<svg ${[`xmlns="http://www.w3.org/2000/svg"`, `width="${size}"`, `height="${size}"`, `fill="currentColor"`, `viewBox="0 0 256 256"`, ...extra].join(' ')}>${body}</svg>`;
	});
}

export function explainBuildError(path, message) {
	const missing = [...message.matchAll(/No matching export in "shared:[^"]*" for import "([^"]+)"/g)].map((m) => m[1]);
	if (missing.length) return `elements: ${path}: imports ${[...new Set(missing)].join(', ')}, which the shared chunk does not export; add ${missing.length > 1 ? 'them' : 'it'} to registry/elements/lib/index.ts`;
	return `elements: ${path}: ${message}`;
}

export async function buildElements({ out = elementsOut } = {}) {
	const errors = [];
	if (!prefix || !/^[a-z][a-z0-9]*$/.test(prefix)) return { names: [], errors: ['brand.json needs an elementPrefix (lowercase letters and digits), the start of every tag name'] };
	const files = elementFiles();
	const seen = new Map();
	for (const f of files) {
		if (seen.has(f.name)) errors.push(`elements: ${f.path} and ${seen.get(f.name)} share the name ${f.name} (tags are <${prefix}-name>)`);
		seen.set(f.name, f.path);
		if (!/^[a-z][a-z0-9-]*$/.test(f.name)) errors.push(`elements: ${f.path} must be kebab-case (the Vue file's name: PixelButton.vue -> pixel-button.ts)`);
	}
	if (errors.length) return { names: [], errors };
	const esbuild = await import('esbuild');
	const tw = await tailwind();
	rmSync(out, { recursive: true, force: true });
	mkdirSync(out, { recursive: true });

	const baseCss = await tw.base();
	const props = properties(baseCss);
	const scopes = [...readFileSync(join(root, 'brand', 'tokens.css'), 'utf8').matchAll(/^\[data-[^{]*\{[^}]*\}/gm)].map((m) => m[0]).filter((rule) => /\[data-(surface|ground)=/.test(rule.slice(0, rule.indexOf('{')))).concat(readFileSync(join(root, 'brand', 'tokens.css'), 'utf8').match(/^@media \(prefers-reduced-transparency[\s\S]*?^\}/m) ?? []).join('\n');
	const base = tw.optimize(`${stripProperties(baseCss)}\n${scopes}`);
	const define = { __DS_PREFIX__: JSON.stringify(prefix) };
	const tsconfigRaw = { compilerOptions: { useDefineForClassFields: false, experimentalDecorators: false, target: 'es2022' } };
	const alias = { '@': reg };

	const sheets = new Map();
	for (const f of files) {
		const text = readFileSync(f.file, 'utf8');
		const sibling = f.file.replace(/\.ts$/, '.css');
		const extra = existsSync(sibling) ? readFileSync(sibling, 'utf8') : '';
		try {
			const shared = [...text.matchAll(/from '@\/(lib\/[\w./-]+)'/g)].map((m) => join(reg, `${m[1]}.ts`)).filter((p) => existsSync(p)).map((p) => readFileSync(p, 'utf8')).join('\n');
			const css = await tw.element(text, extra, shared);
			for (const [k, v] of properties(css)) props.set(k, v);
			sheets.set(f.file, tw.optimize(stripProperties(css)));
		} catch (error) {
			errors.push(`elements: ${f.path}: Tailwind: ${error.message}`);
		}
	}
	if (errors.length) return { names: [], errors };

	const cssModule = (css) => `import { unsafeCSS } from 'lit';\nexport default unsafeCSS(${JSON.stringify(css)});\n`;
	const virtuals = () => ({
		name: 'ds-virtual',
		setup(build) {
			build.onResolve({ filter: /^virtual:(tw|ds-base|ds-properties)$/ }, (a) => ({ path: a.path === 'virtual:tw' ? a.importer : a.path, namespace: a.path.slice('virtual:'.length) }));
			build.onResolve({ filter: /^virtual:icon\// }, (a) => ({ path: a.path.slice('virtual:icon/'.length), namespace: 'icon' }));
			build.onLoad({ filter: /.*/, namespace: 'icon' }, (a) => {
				try {
					return { contents: `export default ${JSON.stringify(iconBody(a.path))};`, loader: 'js' };
				} catch (error) {
					return { errors: [{ text: error.message }] };
				}
			});
			build.onLoad({ filter: /.*/, namespace: 'tw' }, (a) => {
				const css = sheets.get(a.path);
				if (css === undefined) return { errors: [{ text: `virtual:tw imported from ${relative(root, a.path)}, which is not an element component file` }] };
				return { contents: cssModule(css), loader: 'js', resolveDir: root };
			});
			build.onLoad({ filter: /.*/, namespace: 'ds-base' }, () => ({ contents: cssModule(base), loader: 'js', resolveDir: root }));
			build.onLoad({ filter: /.*/, namespace: 'ds-properties' }, () => ({ contents: `export default ${JSON.stringify([...props.values()])};`, loader: 'js' }));
		},
	});

	const common = { bundle: true, format: 'esm', target: 'es2022', minify: true, legalComments: 'none', define, tsconfigRaw, alias, logLevel: 'silent', absWorkingDir: root };
	let sharedExports = [];
	try {
		const r = await esbuild.build({ ...common, entryPoints: { shared: join(elDir, 'lib', 'index.ts') }, outdir: out, plugins: [virtuals()], metafile: true });
		sharedExports = Object.values(r.metafile.outputs).flatMap((o) => o.exports ?? []);
	} catch (error) {
		return { names: [], errors: [`elements: shared chunk: ${error.message}`] };
	}

	const named = sharedExports.filter((n) => n !== 'staticHtml').join(', ');
	const shim = (spec) => (spec === 'static' ? `export { staticHtml as html, unsafeStatic, literal } from './shared.js';` : `export { ${named} } from './shared.js';`);
	const linker = {
		name: 'ds-link',
		setup(build) {
			build.onResolve({ filter: /^(lit|lit\/.*|@lit\/.*|lit-html.*|@\/elements\/lib\/.*)$/ }, (a) => ({ path: a.path === 'lit/static-html.js' ? 'static' : 'all', namespace: 'shared' }));
			build.onLoad({ filter: /.*/, namespace: 'shared' }, (a) => ({ contents: shim(a.path), loader: 'js', resolveDir: out }));
			build.onResolve({ filter: /^\.\/shared\.js$/ }, () => ({ path: './shared.js', external: true }));
			build.onResolve({ filter: /^@\/elements\/components\// }, (a) => {
				if (a.importer && !a.importer.startsWith(join(elDir, 'components')) && a.namespace === 'file') return undefined;
				return { path: `./${basename(a.path).replace(/\.ts$/, '')}.js`, external: true };
			});
		},
	};
	for (const f of files) {
		try {
			await esbuild.build({ ...common, entryPoints: { [f.name]: f.file }, outdir: out, plugins: [virtuals(), linker] });
		} catch (error) {
			errors.push(explainBuildError(f.path, error.message));
		}
	}
	return { names: files.map((f) => f.name), errors };
}

export function buildManifest({ out = elementsOut } = {}) {
	const files = elementFiles();
	if (!files.length) {
		writeFileSync(join(out, 'custom-elements.json'), `${JSON.stringify({ schemaVersion: '1.0.0', modules: [] }, null, 2)}\n`);
		return { errors: [] };
	}
	const tmp = join(root, 'node_modules', '.cache', 'ds-cem');
	mkdirSync(tmp, { recursive: true });
	try {
		execFileSync(join(root, 'node_modules', '.bin', 'cem'), ['analyze', '--litelement', '--globs', ...files.map((f) => relative(root, f.file)), '--outdir', relative(root, tmp), '--quiet'], { cwd: root, stdio: 'pipe' });
	} catch (error) {
		return { errors: [`elements: custom elements manifest: ${error.stderr?.toString() || error.message}`] };
	}
	const cem = JSON.parse(readFileSync(join(tmp, 'custom-elements.json'), 'utf8'));
	const byPath = new Map(files.map((f) => [relative(root, f.file), f]));
	const checked = typeProgram(files);
	const modules = [];
	for (const mod of cem.modules) {
		const f = byPath.get(mod.path);
		if (!f) continue;
		const declarations = (mod.declarations ?? []).filter((d) => d.kind === 'class');
		const main = declarations.find((d) => d.customElement || d.superclass);
		if (!main) continue;
		main.customElement = true;
		main.tagName = tagOf(f.name);
		main.members = (main.members ?? []).filter((m) => m.privacy !== 'private' && m.privacy !== 'protected' && !m.static && !m.name.startsWith('_') && !['internals', 'form'].includes(m.name));
		modules.push({
			kind: 'javascript-module',
			path: `elements/${f.name}.js`,
			declarations: [main],
			exports: [{ kind: 'custom-element-definition', name: main.tagName, declaration: { name: main.name, module: `elements/${f.name}.js` } }],
		});
		writeFileSync(join(out, `${f.name}.d.ts`), typesOf(main, f.file, checked));
		for (const a of main.attributes ?? []) {
			const field = main.members.find((m) => m.name === a.fieldName);
			if (field?.type) a.type = field.type;
		}
	}
	writeFileSync(join(out, 'custom-elements.json'), `${JSON.stringify({ schemaVersion: '1.0.0', readme: '', modules }, null, 2)}\n`);
	return { errors: [] };
}

const require = createRequire(import.meta.url);

function typeProgram(files) {
	const ts = require('typescript');
	const config = ts.getParsedCommandLineOfConfigFile(join(root, 'tsconfig.registry-elements.json'), {}, { ...ts.sys, onUnRecoverableConfigFileDiagnostic: () => {} });
	const program = ts.createProgram(files.map((f) => f.file), { ...config.options, noEmit: true });
	return { ts, program, checker: program.getTypeChecker() };
}

function typesOf(decl, file, { ts, program, checker }) {
	const sf = program.getSourceFile(file);
	const cls = sf.statements.find((s) => ts.isClassDeclaration(s) && s.name?.text === decl.name);
	const F = ts.TypeFormatFlags;
	const flags = F.NoTruncation | F.UseAliasDefinedOutsideCurrentScope;
	const inRegistry = (d) => d.getSourceFile().fileName.startsWith(join(root, 'registry'));
	const isLib = (d) => program.isSourceFileDefaultLibrary(d.getSourceFile());
	const wanted = new Map();
	const unknown = new Set();
	const named = (d) => ts.isTypeAliasDeclaration(d) || ts.isInterfaceDeclaration(d) || ts.isClassDeclaration(d) || ts.isEnumDeclaration(d);
	function addDecl(name, d) {
		if (isLib(d)) return;
		if (!inRegistry(d)) return void unknown.add(name);
		if (wanted.has(name)) return;
		wanted.set(name, d);
		refsIn(d);
		if (ts.isTypeAliasDeclaration(d) && /\btypeof\b/.test(d.type.getText())) namedWithin(checker.getTypeAtLocation(d.name));
	}
	function namedWithin(type) {
		const seen = new Set();
		const walk = (t) => {
			if (!t || seen.has(t)) return;
			seen.add(t);
			const sym = t.aliasSymbol ?? t.getSymbol();
			const d = sym?.declarations?.[0];
			if (d && !isLib(d) && named(d) && !['__type', '__object', '__function'].includes(sym.name)) return void (inRegistry(d) && addDecl(sym.name, d));
			if (t.isUnion?.() || t.isIntersection?.()) return t.types.forEach(walk);
			if (checker.isArrayType?.(t) || checker.isTupleType?.(t)) return checker.getTypeArguments(t).forEach(walk);
			if (t.flags & ts.TypeFlags.Object) for (const p of t.getProperties()) walk(checker.getTypeOfSymbolAtLocation(p, cls));
		};
		walk(type);
	}
	function refsIn(node) {
		node.forEachChild(function inner(n) {
			if (ts.isTypeReferenceNode(n) || ts.isExpressionWithTypeArguments(n)) {
				let sym = checker.getSymbolAtLocation(ts.isTypeReferenceNode(n) ? n.typeName : n.expression);
				if (sym && sym.flags & ts.SymbolFlags.Alias) sym = checker.getAliasedSymbol(sym);
				const d = sym?.declarations?.[0];
				if (d && named(d)) addDecl(sym.name, d);
			}
			n.forEachChild(inner);
		});
	}
	const visitType = (type) => {
		const seen = new Set();
		const walk = (t) => {
			if (!t || seen.has(t)) return;
			seen.add(t);
			const sym = t.aliasSymbol ?? t.getSymbol();
			const d = sym?.declarations?.[0];
			if (d && !isLib(d) && sym.name !== '__type' && sym.name !== '__object' && sym.name !== '__function' && (ts.isTypeAliasDeclaration(d) || ts.isInterfaceDeclaration(d) || ts.isClassDeclaration(d) || ts.isEnumDeclaration(d))) {
				addDecl(sym.name, d);
				if (t.aliasTypeArguments) t.aliasTypeArguments.forEach(walk);
				return;
			}
			if (t.isUnion?.() || t.isIntersection?.()) t.types.forEach(walk);
			if (checker.isArrayType?.(t) || checker.isTupleType?.(t)) checker.getTypeArguments(t).forEach(walk);
			for (const sig of t.getCallSignatures?.() ?? []) {
				sig.getParameters().forEach((p) => walk(checker.getTypeOfSymbolAtLocation(p, cls)));
				walk(sig.getReturnType());
			}
			for (const a of t.aliasTypeArguments ?? []) walk(a);
		};
		walk(type);
	};
	const text = (type) => checker.typeToString(type, cls, flags).replace(/import\("[^"]*"\)\./g, '');
	const fields = [];
	const methods = [];
	const classType = checker.getTypeAtLocation(cls);
	for (const m of decl.members) {
		const sym = classType.getProperty(m.name);
		if (!sym) continue;
		const type = checker.getTypeOfSymbolAtLocation(sym, cls);
		for (const d of sym.declarations ?? []) if (inRegistry(d)) refsIn(d);
		if (m.kind === 'method') {
			const sig = type.getCallSignatures()[0];
			if (!sig) continue;
			visitType(type);
			const params = sig.getParameters().map((p) => {
				const pd = p.declarations?.[0];
				const optional = pd && ts.isParameter(pd) && (!!pd.questionToken || !!pd.initializer);
				return `${p.name}${optional ? '?' : ''}: ${text(checker.getTypeOfSymbolAtLocation(p, cls))}`;
			});
			const ret = text(sig.getReturnType());
			m.parameters = sig.getParameters().map((p, i) => ({ ...(m.parameters?.[i] ?? {}), name: p.name, type: { text: params[i].replace(/^[^:]*:\s*/, '') } }));
			m.return = { type: { text: ret } };
			methods.push(`  ${m.name}(${params.join(', ')}): ${ret};`);
		} else {
			visitType(type);
			const t = text(type);
			m.type = { text: t };
			const optional = /\bundefined\b/.test(t) && !!(sym.flags & ts.SymbolFlags.Optional || /\|\s*undefined|undefined\s*\|/.test(t));
			fields.push(`  ${m.name}${optional ? '?' : ''}: ${t};`);
		}
	}
	if (classType.getProperty('internals')) {
		const have = new Set(decl.members.map((m) => m.name));
		const api = [['form', 'HTMLFormElement | null'], ['validity', 'ValidityState'], ['validationMessage', 'string'], ['willValidate', 'boolean']];
		for (const [name, t] of api) if (!have.has(name)) fields.push(`  readonly ${name}: ${t};`);
		for (const name of ['checkValidity', 'reportValidity']) if (!have.has(name)) methods.push(`  ${name}(): boolean;`);
	}
	const decls = [...wanted].filter(([name]) => name !== decl.name).map(([name, d]) => {
		if (ts.isClassDeclaration(d)) return `export type ${name} = HTMLElement`;
		if (ts.isTypeAliasDeclaration(d) && /\btypeof\b/.test(d.type.getText())) return `export type ${name} = ${checker.typeToString(checker.getTypeAtLocation(d.name), undefined, F.NoTruncation)}`;
		const src = d.getText().replace(/^(export\s+)?(declare\s+)?/, 'export ');
		return src;
	});
	const stand = [...unknown].filter((n) => !wanted.has(n)).map((n) => `export type ${n} = unknown`);
	const events = (decl.events ?? []).map((e) => ` * @fires ${e.name}${e.description ? ` ${e.description}` : ''}`);
	const slots = (decl.slots ?? []).map((s) => ` * @slot ${s.name || '(default)'}${s.description ? ` ${s.description}` : ''}`);
	return `${[...stand, ...decls].map((x) => `${x}\n`).join('')}/**\n * <${decl.tagName}>${decl.description ? `: ${decl.description}` : ''}\n${[...events, ...slots].join('\n')}\n */\nexport declare class ${decl.name} extends HTMLElement {\n${[...fields, ...methods].join('\n')}\n}\ndeclare global {\n  interface HTMLElementTagNameMap {\n    '${decl.tagName}': ${decl.name};\n  }\n}\n`;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
	const { names, errors } = await buildElements();
	if (!errors.length) errors.push(...buildManifest().errors);
	if (errors.length) {
		console.error(errors.join('\n'));
		process.exit(1);
	}
	console.log(`elements: ${names.length} modules -> ${relative(root, elementsOut)}`);
}
