import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { brand } from '../lib/brand.js';
import { assetTheme, assetThemes, brandColors, color, groundsOf, mainTheme, rasterizeScene, rasterizeSvg, type DrawResult } from '../assets/scene.js';
import { drawTemplate, fill, findTemplate, layersOf, reflowsOf, resolveSize, sizesOf, templates, type SceneRequest, type Template } from '../assets/templates.js';
import { drawMerch, findItem, merchItems, physicalSvg, PX_PER_IN } from '../assets/merch.js';
import { imagesToPdf } from '../assets/pdf.js';
import { rgbOf } from '../assets/png.js';
import { encodePixels, readPhoto } from '../assets/io.js';
import type { Photo } from '../assets/scene.js';
import { renderVideo, videoDoc, hasFfmpeg } from '../commands/video.js';
import { ROUTES, SKIES } from '../assets/ribbon.js';
import { DRAWINGS } from '../assets/threads.js';
import { illustrate, illustrateData, STAMP_TONES, type StyleId } from '../illustrate/build.js';
import { checkDesign, checkText, errorsOf, sheetSvg, type Adapter, type DesignDoc, type Finding, type Format, type Painter, type TemplateInfo } from './index.js';
import { PLATFORMS } from './platforms.js';
import { BLOCKS, COMPOSE_THEMES, drawCompose, recipeFor } from '../assets/compose.js';
import { SIZES } from '../assets/sizes.js';
import { blockRects } from './compose.js';
import { SECTIONS, writePage } from '../assets/page.js';

const plainWords = (t: string) => t.replace(/[,:](?=\s|$)/g, '');
const PLACEHOLDER = 'sample:placeholder';
const pictureSlots = (n: number) => (n === 1 ? ['picture'] : Array.from({ length: n }, (_, i) => `picture-${i + 1}`));

const RIBBON_OPTIONS = [{ id: 'texture', values: ['true', 'false'], description: 'The ribbon' }];
const GROUNDS = () => Object.fromEntries(Object.entries(assetThemes()).map(([k, v]) => [k, color(v.ground)]));
const seeded = (t: Template) => layersOf(t).some((l) => l.id === 'ribbon');

function templateInfo(t: Template, kind: 'image' | 'slide'): TemplateInfo {
	const pics = pictureSlots(t.photos ?? 0);
	const themes = t.variants ? Object.keys(t.variants) : [mainTheme()];
	return {
		id: t.id,
		kind,
		description: t.description,
		sizes: sizesOf(t),
		themes,
		grounds: Object.fromEntries(themes.map((v) => [v, color(t.variants?.[v]?.ground ?? assetTheme().ground)])),
		copy: Object.keys(t.slots).map((id) => ({ id, ...(t.required.includes(id) ? { required: true } : {}), ...(id === 'url' ? { description: 'The address; the brand\'s own when it is not passed' } : id === 'page' ? { description: 'A carousel\'s page number, such as 2 / 5' } : ['features', 'items'].includes(id) ? { description: 'Several points, with | between them' } : {}) })),
		images: (t.photos ? pics : []).map((id, i) => ({ id, ...(i < (t.minPhotos ?? 0) ? { required: true } : {}), values: [PLACEHOLDER] })),
		options: seeded(t) ? RIBBON_OPTIONS : [],
		layers: layersOf(t),
		reflows: reflowsOf(t),
		formats: kind === 'slide' ? ['png', 'svg', 'jpg', 'webp', 'pdf'] : ['png', 'svg', 'jpg', 'webp'],
	};
}

function merchInfo(): TemplateInfo[] {
	return merchItems().map((i) => ({
		id: i.id,
		kind: 'merch' as const,
		description: `${i.name}: a print file, ${i.size[0]} by ${i.size[1]} in${i.bleed ? ` and ${i.bleed} in bleed` : ''} (${i.method}).`,
		sizes: ['print'],
		themes: Object.keys(i.variants),
		copy: Object.keys(i.slots ?? {}).map((id) => ({ id, ...(i.required?.includes(id) ? { required: true } : {}) })),
		images: [],
		options: [{ id: 'guides', values: ['true', 'false'], description: 'The trim and safe lines, for proofing' }],
		layers: [],
		formats: ['png', 'svg', 'pdf'] as Format[],
	}));
}

const ILL_SIZES = ['native', 'square', 'portrait', 'story', 'og', 'landscape', 'x-banner', 'linkedin-banner', 'youtube', 'custom'];
function illustrationInfo(): TemplateInfo[] {
	const d = illustrateData();
	return Object.entries(d.styles).map(([id, s]) => {
		const options: TemplateInfo['options'] = [
			...(id === 'ribbon' ? [{ id: 'route', values: ROUTES, description: 'The way the ribbon runs' }, { id: 'time', range: [0, 600] as [number, number], description: 'Seconds into its movement' }] : []),
			...(['ribbon', 'sky', 'stamps'].includes(id) ? [{ id: 'sky', values: SKIES, description: 'The gradient behind' }] : []),
			...(['drawing', 'stamp'].includes(id) ? [{ id: 'art', values: DRAWINGS, description: 'The thread drawing' }, { id: 'turn', range: [-180, 180] as [number, number], description: 'Degrees an object is turned' }] : []),
			...(id === 'stamp' ? [{ id: 'tone', values: STAMP_TONES, description: 'The color of the stamp' }] : []),
			...(['drawing', 'stamp', 'stamps'].includes(id) ? [{ id: 'clear', values: ['true', 'false'], description: 'No ground behind it' }] : []),
		];
		const words = id === 'stamp' ? ['words'] : id === 'stamps' ? [1, 2, 3, 4, 5].map((n) => `words-${n}`) : [];
		return {
			id,
			kind: 'illustration' as const,
			description: s.description,
			sizes: ILL_SIZES,
			themes: Object.keys(assetThemes()),
			grounds: GROUNDS(),
			copy: words.map((w) => ({ id: w, description: 'A stamp\'s words, as "Title: line"' })),
			images: s.image ? Array.from({ length: 8 }, (_, i) => ({ id: i ? `picture-${i + 1}` : 'picture', ...(i === 0 && s.image === 'required' ? { required: true } : {}) })) : [],
			options,
			layers: [],
			formats: ['png', 'svg'] as Format[],
		};
	});
}

function videoInfo(): TemplateInfo[] {
	const d = videoDoc();
	return d.templates.map((t) => ({
		id: t.id,
		kind: 'video' as const,
		description: `${t.description} A seamless loop; the PNG is its first frame.`,
		sizes: Object.keys(d.sizes),
		themes: Object.keys(assetThemes()),
		grounds: GROUNDS(),
		copy: [],
		images: [],
		options: [{ id: 'seconds', range: [2, 20] as [number, number] }, { id: 'fps', range: [12, 60] as [number, number] }],
		layers: [],
		formats: (hasFfmpeg() ? ['png', 'mp4'] : ['png']) as Format[],
	}));
}

let infos: TemplateInfo[] | undefined;
const allTemplates = () => (infos ??= [...templates('image').map((t) => templateInfo(t, 'image')), ...templates('deck').map((t) => templateInfo(t, 'slide')), ...merchInfo(), ...illustrationInfo(), ...videoInfo()]);
const kindOf = (id: string) => allTemplates().find((t) => t.id === id)!.kind;

function nativeSize(id: string): [number, number] {
	return illustrateData().styles[id as StyleId]!.size ?? [1080, 1080];
}

const yes = (v: unknown) => (v === undefined ? undefined : v === true || v === 'true');

async function requestOf(doc: DesignDoc, dir: string): Promise<{ t: Template; req: SceneRequest }> {
	const t = findTemplate(doc.kind === 'slide' ? 'deck' : 'image', doc.template);
	const files = pictureSlots(t.photos ?? 0).map((s) => doc.images[s]).filter((v): v is string => Boolean(v));
	const sample = files.includes(PLACEHOLDER);
	const photos: Photo[] = await Promise.all(files.filter((f) => f !== PLACEHOLDER).map((f) => readPhoto(dir, f)));
	const custom = doc.size.id === 'custom' ? { width: doc.size.width, height: doc.size.height } : {};
	return { t, req: { size: doc.size.id, ...custom, variant: doc.theme, slots: doc.copy, photos, placeholders: sample, seed: doc.seed, texture: yes(doc.options.texture), edits: doc.layers } };
}

async function filesOf(drawn: DrawResult, formats: Format[], scale: number, pdfWidth?: number): Promise<Record<string, Uint8Array>> {
	const files: Record<string, Uint8Array> = {};
	const raster = formats.some((f) => f !== 'svg') ? await rasterizeScene(drawn, { scale }) : undefined;
	for (const f of formats) {
		if (f === 'svg') files.svg = Buffer.from(drawn.svg);
		else if (f === 'png') files.png = raster!.png;
		else if (f === 'jpg' || f === 'webp') files[f] = encodePixels(raster!.pixels, raster!.width, raster!.height, f);
		else if (f === 'pdf') files.pdf = imagesToPdf([{ rgb: rgbOf(raster!.pixels), width: raster!.width, height: raster!.height }], pdfWidth ?? 960);
	}
	return files;
}

async function renderCompose(doc: DesignDoc, dir: string, formats: Format[], scale: number) {
	const pictures: Record<string, Photo> = {};
	for (const { block } of blockRects(doc)) {
		const v = doc.images[block.id];
		if (block.type === 'picture' && v && v !== PLACEHOLDER && v !== 'none') pictures[block.id] = await readPhoto(dir, v);
	}
	const { drawn, layers } = await drawCompose(doc, pictures);
	const print = ['a4', 'letter', 'business-card'].includes(doc.size.id);
	return { files: await filesOf(drawn, formats, scale, print ? (doc.size.width / 300) * 72 : undefined), layers };
}

async function renderMerch(doc: DesignDoc, formats: Format[], scale: number) {
	const item = findItem(doc.template);
	const { drawn, widthIn, heightIn, scene } = await drawMerch(item, { variant: doc.theme, seed: doc.seed, guides: yes(doc.options.guides), slots: doc.copy });
	if (!scene.ground && formats.includes('pdf')) throw new Error(`${item.id} in ${doc.theme} is one color on a clear ground, which a PDF page cannot hold: use png or svg.`);
	const files: Record<string, Uint8Array> = {};
	const raster = formats.some((f) => f !== 'svg') ? await rasterizeScene(drawn, { scale, dpi: Math.round(PX_PER_IN * scale) }) : undefined;
	if (formats.includes('svg')) files.svg = Buffer.from(physicalSvg(drawn.svg, widthIn, heightIn));
	if (formats.includes('png')) files.png = raster!.png;
	if (formats.includes('pdf')) files.pdf = imagesToPdf([{ rgb: rgbOf(raster!.pixels), width: raster!.width, height: raster!.height }], widthIn * 72);
	return { files, layers: await groundsOf(drawn) };
}

async function renderIllustration(doc: DesignDoc, dir: string, formats: Format[], scale: number) {
	const o = doc.options;
	const native = doc.size.id === 'native';
	const pics = ['picture', ...Array.from({ length: 7 }, (_, i) => `picture-${i + 2}`)].map((k) => doc.images[k]).filter((v): v is string => Boolean(v) && v !== PLACEHOLDER);
	const photos = await Promise.all(pics.map((f) => readPhoto(dir, f)));
	const r = await illustrate({
		style: doc.template as StyleId,
		photos,
		seed: doc.seed,
		time: o.time as number | undefined,
		theme: doc.theme,
		route: o.route as string | undefined,
		sky: o.sky as string | undefined,
		art: typeof o.art === 'string' ? [o.art] : [],
		tone: o.tone as string | undefined,
		turn: o.turn as number | undefined,
		clear: yes(o.clear),
		words: ['words', 'words-1', 'words-2', 'words-3', 'words-4', 'words-5'].map((w) => doc.copy[w]).filter((v): v is string => Boolean(v?.trim())),
		...(native ? {} : { width: doc.size.width, height: doc.size.height }),
	});
	const files: Record<string, Uint8Array> = {};
	if (formats.includes('svg')) files.svg = Buffer.from(r.svg);
	if (formats.includes('png')) files.png = scale === 1 ? r.png : (await rasterizeSvg(r.svg, { scale })).png;
	return { files, layers: [] };
}

async function renderLoop(doc: DesignDoc, formats: Format[]) {
	const work = mkdtempSync(join(tmpdir(), 'ds-design-video-'));
	try {
		const files: Record<string, Uint8Array> = {};
		const req = { template: doc.template, size: doc.size.id, seed: doc.seed ?? 0, theme: doc.theme, seconds: doc.options.seconds as number | undefined, fps: doc.options.fps as number | undefined };
		if (formats.includes('png')) files.png = (await renderVideo(req)).still;
		if (formats.includes('mp4')) files.mp4 = await renderVideo.mp4(req, work);
		return { files, layers: [] };
	} finally {
		rmSync(work, { recursive: true, force: true });
	}
}

export function adapter(): Adapter {
	return {
		brand: brand().bin,
		templates: allTemplates,
		defaults(template, size) {
			if (template === 'compose') {
				const p = SIZES.find((x) => x.id === size);
				const [width, height] = p ? [p.width, p.height] : [1200, 675];
				return { size: { id: size, width, height }, theme: mainTheme(), seed: 0, options: {} };
			}
			const kind = kindOf(template);
			if (kind === 'image' || kind === 'slide') {
				const t = findTemplate(kind === 'slide' ? 'deck' : 'image', template);
				const s = size === 'custom' ? { id: 'custom', width: 1200, height: 675 } : resolveSize(t, size);
				return { size: { id: s.id, width: s.width, height: s.height }, theme: t.variants ? Object.keys(t.variants)[0] : mainTheme(), seed: seeded(t) ? 0 : undefined, options: (seeded(t) ? { texture: true } : {}) as DesignDoc['options'] };
			}
			if (kind === 'merch') {
				const i = findItem(template);
				const px = (n: number) => Math.round((n + 2 * i.bleed) * PX_PER_IN);
				return { size: { id: 'print', width: px(i.size[0]), height: px(i.size[1]) }, theme: Object.keys(i.variants)[0], seed: undefined, options: {} };
			}
			if (kind === 'video') {
				const [width, height] = videoDoc().sizes[size]!;
				return { size: { id: size, width, height }, theme: mainTheme(), seed: 0, options: {} };
			}
			const p = PLATFORMS.find((x) => x.id === size);
			const [width, height] = p ? [p.width, p.height] : size === 'custom' ? [1600, 900] : nativeSize(template);
			return { size: { id: size, width, height }, theme: mainTheme(), seed: 0, options: {} };
		},
		async render(doc, dir, out) {
			if (doc.template === 'compose') return renderCompose(doc, dir, out.formats, out.scale);
			if (doc.kind === 'merch') return renderMerch(doc, out.formats, out.scale);
			if (doc.kind === 'illustration') return renderIllustration(doc, dir, out.formats, out.scale);
			if (doc.kind === 'video') return renderLoop(doc, out.formats);
			const { t, req } = await requestOf(doc, dir);
			const { drawn } = await drawTemplate(t, req);
			return { files: await filesOf(drawn, out.formats, out.scale), layers: await groundsOf(drawn) };
		},
		compose: {
			blocks: () => BLOCKS,
			themes: Object.keys(COMPOSE_THEMES),
			grounds: Object.fromEntries(Object.entries(COMPOSE_THEMES).map(([k, v]) => [k, color(v.ground)])),
			sizes: ['square', ...SIZES.map((x) => x.id).filter((id) => id !== 'square'), 'custom'],
			formats: ['png', 'svg', 'jpg', 'webp', 'pdf'],
			recipe: (template, size, copy) => recipeFor(template, size, copy),
		},
		page: { sections: () => SECTIONS, flavors: ['react', 'elements', 'html'], write: writePage },
		sample(template) {
			if (template === 'compose') return {};
			const kind = kindOf(template);
			const slots = kind === 'image' || kind === 'slide' ? findTemplate(kind === 'slide' ? 'deck' : 'image', template).slots : kind === 'merch' ? findItem(template).slots ?? {} : {};
			return Object.fromEntries(Object.entries(slots).filter(([k, v]) => v && k !== 'url').map(([k, v]) => [k, fill(v)]));
		},
		colors: brandColors,
		words: plainWords,
		aliases: {
			sizes: { x: 'x-banner', 'linkedin-company': 'linkedin-page', card: 'landscape', tile: 'tile', share: 'og' },
			themes: { black: 'dark', night: 'dark', navy: 'dark', white: 'light', day: 'light', color: 'blue' },
			copy: { title: 'headline', text: 'body', statement: 'headline' },
			layers: { threads: 'ribbon', band: 'ribbon', wave: 'ribbon', texture: 'ribbon', gradient: 'sky', address: 'url', photos: 'pictures', picture: 'pictures', image: 'pictures', strips: 'pictures', rail: 'pictures' },
		},
	};
}

export const paint: Painter = async (spec) => (await rasterizeSvg(sheetSvg(spec, brand().fonts.files.find((f) => f.role === 'text')!.family))).png;

export async function checkPlain(t: Template, kind: 'image' | 'slide', drawn: DrawResult, d: { size: string; variant?: string; copy: Record<string, string> }): Promise<Finding[]> {
	const info = allTemplates().find((x) => x.id === t.id)!;
	const doc = { version: 1, brand: brand().bin, kind, template: t.id, size: { id: d.size, width: drawn.width, height: drawn.height }, theme: d.variant, copy: d.copy, images: {}, options: {}, layers: {}, history: [], future: [] } as DesignDoc;
	return checkDesign({ doc, info, layers: await groundsOf(drawn), adapter: { colors: brandColors, words: plainWords } });
}

export async function mustPass(name: string, ...args: Parameters<typeof checkPlain>) {
	const findings = errorsOf(await checkPlain(...args));
	if (findings.length) throw new Error(`${name} breaks a rule, so nothing was written.\n${checkText(findings)}`);
}
