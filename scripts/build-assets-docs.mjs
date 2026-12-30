import { fork } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const { templates, sceneFor, catalogOf } = await import(join(root, 'dist/assets/templates.js'));
const { drawScene, rasterizeScene } = await import(join(root, 'dist/assets/scene.js'));
const { merchItems, merchScene, merchCatalog } = await import(join(root, 'dist/assets/merch.js'));
const { videoCatalog } = await import(join(root, 'dist/commands/video.js'));
const { illustrate, illustrateData } = await import(join(root, 'dist/illustrate/build.js'));
const { Resvg } = await import('@resvg/resvg-js');
const { recipes } = await import(join(root, 'dist/commands/recipe.js'));
const { drawCompose } = await import(join(root, 'dist/assets/compose.js'));
const { adapter } = await import(join(root, 'dist/design/adapter.js'));
const { COVERAGE } = await import(join(root, 'dist/commands/coverage.js'));

const out = join(root, 'apps/www/public/assets');
const jobs = [];
const job = (list, batch, run) => jobs.push({ list, batch, run });
const shot = async (scene, file, longest) => {
	const d = await drawScene(scene);
	const r = await rasterizeScene(d, { scale: Math.min(1, longest / Math.max(d.width, d.height)) });
	writeFileSync(join(out, file), r.png);
	return { src: `/assets/${file}`, width: r.width, height: r.height };
};

const SHOWN = new Set(['square', 'portrait', 'story', 'og', 'x-banner', 'ad-300x250', 'ad-728x90', 'ad-970x250', 'phone-wallpaper']);
for (const t of templates('image')) {
	const shapes = t.sizes.filter((size, i) => i === 0 || SHOWN.has(size));
	for (const size of shapes) {
		const variants = t.variants ? Object.keys(t.variants) : [undefined];
		for (const variant of size === shapes[0] ? variants : variants.slice(0, 1)) {
			job('images', 16, async () => {
				const name = `${t.id}${t.sizes.length > 1 ? `-${size}` : ''}${variant ? `-${variant}` : ''}`;
				const drawn = sceneFor(t, { size, variant, sample: true });
				const img = await shot(drawn.scene, `${name}.png`, 720);
				return { name, template: t.id, group: t.group, title: t.name, size, variant, canvas: `${drawn.width}x${drawn.height}`, ...img };
			});
		}
	}
}
for (const [i, t] of templates('deck').entries()) job('slides', 16, async () => ({ name: t.id, title: t.name, group: t.group, ...(await shot(sceneFor(t, { seed: i, sample: true }).scene, `deck-${t.id}.png`, 960)) }));
for (const item of merchItems()) {
	for (const variant of Object.keys(item.variants)) {
		job('merch', 2, async () => {
			const { scene } = merchScene(item, { variant, sample: true });
			return { name: `${item.id}-${variant}`, item: item.id, title: item.name, variant, ...(await shot(scene, `merch-${item.id}-${variant}.png`, 640)) };
		});
	}
}
const small = (req, file, title, detail, longest = 720) => job('illustrations', 6, async () => {
	const r = await illustrate(req);
	const k = Math.min(1, longest / Math.max(r.width, r.height));
	const w = Math.round(r.width * k);
	const h = Math.round(r.height * k);
	const png = Buffer.from(new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><image href="data:image/png;base64,${r.png.toString('base64')}" width="${w}" height="${h}"/></svg>`).render().asPng());
	writeFileSync(join(out, file), png);
	return { name: file.replace(/\.png$/, ''), title, detail, style: req.style, src: `/assets/${file}`, width: w, height: h, canvas: `${r.width}x${r.height}` };
});
const ill = illustrateData();
for (const theme of ['dark', 'light']) small({ style: 'ribbon', theme }, `ill-ribbon-${theme}.png`, 'Ribbon', `ribbon --theme ${theme}`);
for (const route of ['side', 'rise']) small({ style: 'ribbon', theme: 'dark', route }, `ill-ribbon-${route}.png`, 'Ribbon', `ribbon --route ${route}`);
for (const sky of ['lead', 'dusk', 'dawn', 'evening']) small({ style: 'sky', sky }, `ill-sky-${sky}.png`, 'Gradient', `sky --sky ${sky}`);
for (const art of ['lock', 'key', 'laptop', 'licenses', 'servers']) small({ style: 'drawing', theme: 'dark', art: [art] }, `ill-drawing-${art}.png`, 'Thread drawing', `drawing --art ${art}`, 480);
for (const art of ['voice', 'field', 'peak', 'curl', 'net', 'rays']) small({ style: 'drawing', theme: 'light', art: [art] }, `ill-drawing-${art}.png`, 'Thread drawing', `drawing --art ${art} --theme light`, 480);
for (const [i, tone] of ['blue', 'cream', 'ink', 'beige'].entries()) small({ style: 'stamp', tone, words: [ill.words[i]] }, `ill-stamp-${tone}.png`, 'Stamp', `stamp --tone ${tone} --words "${ill.words[i]}"`, 640);
small({ style: 'stamps' }, 'ill-stamps.png', 'Stamp row', 'stamps');
for (const [id, r] of Object.entries(recipes())) {
	job('recipes', 8, async () => {
		const base = adapter().defaults('compose', r.size);
		const d = { ...base, version: 1, kind: 'image', template: 'compose', copy: { ...r.sample }, images: {}, layers: {}, blocks: r.blocks, grid: r.grid ?? { cols: 12, rows: 12 }, theme: r.theme, options: { ...r.options } };
		const { drawn } = await drawCompose(d, {});
		const k = Math.min(1, 480 / Math.max(drawn.width, drawn.height));
		const ras = await rasterizeScene(drawn, { scale: k });
		writeFileSync(join(out, `recipe-${id}.png`), ras.png);
		return { name: id, title: id, group: r.group, description: r.description, size: r.size, src: `/assets/recipe-${id}.png`, width: ras.width, height: ras.height };
	});
}

if (process.send) {
	const [from, to] = process.argv.slice(2).map(Number);
	const made = [];
	for (const j of jobs.slice(from, to)) made.push(await j.run());
	await new Promise((done, failed) => process.send(made, (e) => (e ? failed(e) : done())));
	process.exit(0);
}

const batch = (from, to) => new Promise((done, failed) => {
	let made;
	const child = fork(import.meta.filename, [from, to]);
	child.on('message', (m) => { made = m; });
	child.on('error', failed);
	child.on('close', (code, signal) => (code === 0 && made ? done(made) : failed(new Error(`assets docs: the previews ${from} to ${to - 1} stopped (${signal ?? `exit ${code}`})`))));
});

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const { images, slides, merch, illustrations, recipes: recipeShots } = await (async () => {
	const made = { images: [], slides: [], merch: [], illustrations: [], recipes: [] };
	for (let from = 0; from < jobs.length; ) {
		const { list, batch: size } = jobs[from];
		let to = from;
		while (to < jobs.length && to - from < size && jobs[to].list === list) to++;
		made[list].push(...(await batch(from, to)));
		from = to;
	}
	return made;
})();
const doc = { recipes: recipeShots, coverage: COVERAGE, images, slides, merch, illustrations, illustrate: { styles: ill.styles }, catalog: { image: catalogOf('image'), deck: catalogOf('deck'), merch: merchCatalog(), video: videoCatalog() } };
writeFileSync(join(root, 'apps/www/lib/assets.generated.json'), JSON.stringify(doc, null, 1) + '\n');
console.log(`assets docs: ${recipeShots.length} recipes, ${illustrations.length} illustrations, ${images.length} images, ${slides.length} slides, ${merch.length} print files -> apps/www/public/assets`);
