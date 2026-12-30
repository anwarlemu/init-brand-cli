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
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const shot = async (scene, file, longest) => {
	const d = await drawScene(scene);
	const r = await rasterizeScene(d, { scale: Math.min(1, longest / Math.max(d.width, d.height)) });
	writeFileSync(join(out, file), r.png);
	return { src: `/assets/${file}`, width: r.width, height: r.height };
};

const SHOWN = new Set(['square', 'portrait', 'story', 'og', 'x-banner', 'ad-300x250', 'ad-728x90', 'ad-970x250', 'phone-wallpaper']);
const images = [];
for (const t of templates('image')) {
	const shapes = t.sizes.filter((size, i) => i === 0 || SHOWN.has(size));
	for (const size of shapes) {
		const variants = t.variants ? Object.keys(t.variants) : [undefined];
		for (const variant of size === shapes[0] ? variants : variants.slice(0, 1)) {
			const name = `${t.id}${t.sizes.length > 1 ? `-${size}` : ''}${variant ? `-${variant}` : ''}`;
			const drawn = sceneFor(t, { size, variant, sample: true });
			const img = await shot(drawn.scene, `${name}.png`, 720);
			images.push({ name, template: t.id, group: t.group, title: t.name, size, variant, canvas: `${drawn.width}x${drawn.height}`, ...img });
		}
	}
}
const slides = [];
for (const [i, t] of templates('deck').entries()) slides.push({ name: t.id, title: t.name, group: t.group, ...(await shot(sceneFor(t, { seed: i, sample: true }).scene, `deck-${t.id}.png`, 960)) });
const merch = [];
for (const item of merchItems()) {
	for (const variant of Object.keys(item.variants)) {
		const { scene } = merchScene(item, { variant, sample: true });
		merch.push({ name: `${item.id}-${variant}`, item: item.id, title: item.name, variant, ...(await shot(scene, `merch-${item.id}-${variant}.png`, 640)) });
	}
}
const illustrations = [];
const small = async (req, file, title, detail, longest = 720) => {
	const r = await illustrate(req);
	const k = Math.min(1, longest / Math.max(r.width, r.height));
	const w = Math.round(r.width * k);
	const h = Math.round(r.height * k);
	const png = Buffer.from(new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><image href="data:image/png;base64,${r.png.toString('base64')}" width="${w}" height="${h}"/></svg>`).render().asPng());
	writeFileSync(join(out, file), png);
	illustrations.push({ name: file.replace(/\.png$/, ''), title, detail, style: req.style, src: `/assets/${file}`, width: w, height: h, canvas: `${r.width}x${r.height}` });
};
const ill = illustrateData();
for (const theme of ['dark', 'light']) await small({ style: 'ribbon', theme }, `ill-ribbon-${theme}.png`, 'Ribbon', `ribbon --theme ${theme}`);
for (const route of ['side', 'rise']) await small({ style: 'ribbon', theme: 'dark', route }, `ill-ribbon-${route}.png`, 'Ribbon', `ribbon --route ${route}`);
for (const sky of ['lead', 'dusk', 'dawn', 'evening']) await small({ style: 'sky', sky }, `ill-sky-${sky}.png`, 'Gradient', `sky --sky ${sky}`);
for (const art of ['lock', 'key', 'laptop', 'licenses', 'servers']) await small({ style: 'drawing', theme: 'dark', art: [art] }, `ill-drawing-${art}.png`, 'Thread drawing', `drawing --art ${art}`, 480);
for (const art of ['voice', 'field', 'peak', 'curl', 'net', 'rays']) await small({ style: 'drawing', theme: 'light', art: [art] }, `ill-drawing-${art}.png`, 'Thread drawing', `drawing --art ${art} --theme light`, 480);
for (const [i, tone] of ['blue', 'cream', 'ink', 'beige'].entries()) await small({ style: 'stamp', tone, words: [ill.words[i]] }, `ill-stamp-${tone}.png`, 'Stamp', `stamp --tone ${tone} --words "${ill.words[i]}"`, 640);
await small({ style: 'stamps' }, 'ill-stamps.png', 'Stamp row', 'stamps');
const recipeShots = [];
for (const [id, r] of Object.entries(recipes())) {
	const base = adapter().defaults('compose', r.size);
	const d = { ...base, version: 1, kind: 'image', template: 'compose', copy: { ...r.sample }, images: {}, layers: {}, blocks: r.blocks, grid: r.grid ?? { cols: 12, rows: 12 }, theme: r.theme, options: { ...r.options } };
	const { drawn } = await drawCompose(d, {});
	const k = Math.min(1, 480 / Math.max(drawn.width, drawn.height));
	const ras = await rasterizeScene(drawn, { scale: k });
	writeFileSync(join(out, `recipe-${id}.png`), ras.png);
	recipeShots.push({ name: id, title: id, group: r.group, description: r.description, size: r.size, src: `/assets/recipe-${id}.png`, width: ras.width, height: ras.height });
}
const doc = { recipes: recipeShots, coverage: COVERAGE, images, slides, merch, illustrations, illustrate: { styles: ill.styles }, catalog: { image: catalogOf('image'), deck: catalogOf('deck'), merch: merchCatalog(), video: videoCatalog() } };
writeFileSync(join(root, 'apps/www/lib/assets.generated.json'), JSON.stringify(doc, null, 1) + '\n');
console.log(`assets docs: ${recipeShots.length} recipes, ${illustrations.length} illustrations, ${images.length} images, ${slides.length} slides, ${merch.length} print files -> apps/www/public/assets`);
