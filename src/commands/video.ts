import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { brand, packageRoot } from '../lib/brand.js';
import { assetTheme, assetThemes, drawScene, mainTheme, rasterizeScene, type Layer, type Scene } from '../assets/scene.js';
import { unknown } from '../assets/templates.js';
import { muxMjpeg } from '../assets/mp4.js';
import { display, format, int, str, write, type Flags } from '../assets/io.js';

const require = createRequire(import.meta.url);
const jpeg = require('jpeg-js') as { encode: (img: { data: Buffer; width: number; height: number }, quality: number) => { data: Buffer } };

export const VIDEO_FLAGS = ['template', 'size', 'theme', 'seed', 'seconds', 'fps', 'format', 'out', 'still', 'list'];

type VideoTemplate = {
	id: string;
	name: string;
	from: string;
	description: string;
	ribbon: 'loop' | 'light' | 'none';
	logo: boolean;
	url: boolean;
	logoAt?: 'center';
	sting?: 'reveal' | 'rise';
};
type VideoDoc = { fps: number; seconds: number; sizes: Record<string, [number, number]>; templates: VideoTemplate[] };

let doc: VideoDoc | undefined;
export function videoDoc(): VideoDoc {
	doc ??= JSON.parse(readFileSync(join(packageRoot, 'brand', 'assets', 'video.json'), 'utf8')) as VideoDoc;
	return doc;
}

export function hasFfmpeg(): boolean {
	if (process.env.DS_NO_FFMPEG) return false;
	const r = spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' });
	return r.status === 0;
}

export function videoCatalog() {
	const d = videoDoc();
	return {
		templates: d.templates.map((t) => ({ id: t.id, name: t.name, description: t.description, from: t.from })),
		sizes: Object.entries(d.sizes).map(([id, [width, height]]) => ({ id, width, height })),
		fps: d.fps,
		seconds: d.seconds,
		formats: ['mp4', 'webm', 'frames', 'all'],
		encoder: 'ffmpeg (H.264 MP4, VP9 WebM) when installed; otherwise PNG frames and a Motion JPEG MP4.',
	};
}

export function videoFrame(t: VideoTemplate, size: [number, number], phase: number, seed: number, theme?: string, seconds = 6): Scene {
	const [W, H] = size;
	const k = Math.min(W, H) / 1080;
	const th = assetTheme(theme);
	const layers: Layer[] = [];
	if (t.ribbon !== 'none') {
		const start = 6 + (seed % 60);
		layers.push({ type: 'ribbon', id: 'ribbon', route: 'lead', scheme: th.scheme, clock: start + (t.ribbon === 'light' ? 0.6 : 1.6) * Math.sin(2 * Math.PI * phase), scale: W > H ? 1 : 1.1, ...(t.ribbon === 'light' ? { light: { x: 0.62, y: 0.3, age: phase * seconds * 1000 } } : {}) });
	}
	const story = H > W * 1.5;
	const m = 64 * k;
	const foot = story ? H - 356 * k : H - m;
	const mid = t.logoAt === 'center';
	const ease = (x: number) => 1 - (1 - Math.min(1, Math.max(0, x))) ** 3;
	const lh = (mid ? 150 : 76) * k;
	const lw = (lh * 359.341) / 200;
	const opacity = t.sting === 'reveal' ? ease((phase - 0.12) / 0.12) : undefined;
	const slots: Record<string, string> = {};
	if (t.logo) layers.push({ type: 'logo', lockup: 'horizontal', color: th.mark, box: [mid ? W / 2 - lw / 2 : m, mid ? H * 0.76 - lh / 2 : foot - lh, lw, lh], align: mid ? 'center' : 'left', ...(opacity !== undefined ? { opacity } : {}) });
	const b = brand() as ReturnType<typeof brand> & { domain?: string; tagline?: string };
	if (t.url) {
		slots.url = b.domain ?? new URL(b.site).host;
		layers.push({ type: 'text', slot: 'url', face: 'label', size: 26 * k, leading: 36 * k, color: th.fg, x: W - m - 400 * k, top: foot - 19 * k, w: 400 * k, align: 'right', maxLines: 1, min: 12 });
	}
	if (t.sting === 'rise' && b.tagline) {
		const px = (W > H ? 132 : 120) * k;
		const words = b.tagline.split(' ');
		const half = Math.ceil(words.length / 2) - 1;
		const lines = [words.slice(0, half).join(' '), words.slice(half).join(' ')];
		lines.forEach((line, i) => {
			const p = ease((phase - 0.08 - i * 0.012) / 0.1);
			const id = `line-${i + 1}`;
			slots[id] = line;
			layers.push({ type: 'text', id, slot: id, face: 'display', size: px, leading: px * 1.12, color: th.fg, x: m, top: foot - (t.logo ? lh + 48 * k : 0) - lines.length * px * 1.12 + (i + 0.1) * px * 1.12 + (1 - p) * 16 * k, w: W - 2 * m, maxLines: 1, opacity: Math.max(0, Math.min(1, p)) });
		});
	}
	return { width: W, height: H, ground: th.ground, layers, slots, own: Object.keys(slots), seed: 0 };
}

const stillAt = (t: VideoTemplate) => (t.sting ? 0.6 : 0);

export function videoHelp(): string {
	const b = brand().bin;
	const d = videoDoc();
	return [
		`Short loops of the ribbon and two stings: ${d.seconds} s at ${d.fps} fps. MP4 and WebM through ffmpeg when it is installed;`,
		'otherwise PNG frames and a Motion JPEG MP4. Frames are deterministic per --seed.',
		'',
		`  ${b} video ribbon-loop --size square --theme light`,
		`  ${b} video --template logo-reveal --size vertical`,
		`  ${b} video --template ribbon-ground --still       (one frame, for reduced motion)`,
		`  ${b} video --list`,
		'',
		`Themes: ${Object.keys(assetThemes()).join(', ')}. Templates: ${d.templates.map((t) => t.id).join(', ')}. Sizes: ${Object.entries(d.sizes).map(([k, [w, h]]) => `${k} ${w}x${h}`).join(', ')}.`,
		'--format mp4, webm, frames or all (default: mp4 and webm with ffmpeg, frames and mp4 without). --seconds 2 to 20, --fps 12 to 60.',
		'--out is a directory (default video/).',
	].join('\n');
}

export async function runVideo(cwd: string, args: string[], flags: Flags): Promise<{ json: unknown; text: string }> {
	const d = videoDoc();
	if (flags.list === true || args[0] === 'list') {
		const cat = videoCatalog();
		return { json: cat, text: [...cat.templates.map((t) => `${t.id.padEnd(16)}${t.description}`), '', `Sizes: ${cat.sizes.map((s) => `${s.id} ${s.width}x${s.height}`).join(', ')}`, `${cat.seconds} s at ${cat.fps} fps. ${cat.encoder}`].join('\n') };
	}
	if (args.length > 1) throw new Error(`video takes one template: ${brand().bin} video ribbon-loop.`);
	if (args[0] && str(flags.template) && args[0] !== str(flags.template)) throw new Error(`--template ${str(flags.template)} and ${args[0]} disagree. Pass one.`);
	const id = str(flags.template) ?? args[0];
	if (!id) throw new Error(`Name a template: ${brand().bin} video --template ribbon-loop (--list shows them).`);
	const t = d.templates.find((x) => x.id === id.toLowerCase());
	if (!t) throw unknown('template', id, d.templates.map((x) => x.id));
	const sizeId = (str(flags.size) ?? 'square').toLowerCase();
	const size = d.sizes[sizeId];
	if (!size) throw unknown('size', sizeId, Object.keys(d.sizes));
	const seed = int(flags, 'seed', 0, 0, 1_000_000);
	const theme = (str(flags.theme) ?? mainTheme()).toLowerCase();
	if (!assetThemes()[theme]) throw unknown('theme', theme, Object.keys(assetThemes()));
	const fps = int(flags, 'fps', d.fps, 12, 60);
	const seconds = int(flags, 'seconds', d.seconds, 2, 20);
	const ff = hasFfmpeg();
	const fmt = format(flags, ['mp4', 'webm', 'frames', 'all'], ff ? 'all' : 'frames');
	if ((fmt === 'webm') && !ff) throw new Error('WebM needs ffmpeg on the PATH. Without it: --format frames or mp4 (Motion JPEG).');
	const dir = resolve(cwd, str(flags.out) ?? 'video');
	const name = `${t.id}-${sizeId}${theme === mainTheme() ? '' : `-${theme}`}${seed ? `-${seed}` : ''}`;
	const files: { path: string; format: string; width: number; height: number; frames?: number; fps?: number; encoder?: string }[] = [];

	if (flags.still === true) {
		const r = await rasterizeScene(await drawScene(videoFrame(t, size, stillAt(t), seed, theme, seconds)));
		const path = join(dir, `${name}-still.png`);
		write(path, r.png);
		files.push({ path: display(cwd, path), format: 'png', width: size[0], height: size[1] });
		return { json: { files, template: t.id, size: sizeId, theme, seed }, text: files.map((f) => `${f.path}  ${f.width}x${f.height}`).join('\n') };
	}

	const count = fps * seconds;
	const work = mkdtempSync(join(tmpdir(), 'ds-video-'));
	const jpegs: Buffer[] = [];
	const keepFrames = fmt === 'frames' || (fmt === 'all' && !ff);
	try {
		for (let f = 0; f < count; f++) {
			const r = await rasterizeScene(await drawScene(videoFrame(t, size, f / count, seed, theme, seconds)));
			const file = `frame-${String(f + 1).padStart(4, '0')}.png`;
			write(join(work, file), r.png);
			if (keepFrames) write(join(dir, name, file), r.png);
			if (!ff && fmt !== 'frames') jpegs.push(jpeg.encode({ data: r.pixels, width: r.width, height: r.height }, 92).data);
		}
		if (keepFrames) files.push({ path: display(cwd, join(dir, name)), format: 'frames', width: size[0], height: size[1], frames: count, fps });
		if (ff) {
			const input = join(work, 'frame-%04d.png');
			if (fmt === 'mp4' || fmt === 'all') {
				const out = join(dir, `${name}.mp4`);
				write(out, '');
				encodeMp4(input, fps, out);
				files.push({ path: display(cwd, out), format: 'mp4', width: size[0], height: size[1], frames: count, fps, encoder: 'ffmpeg libx264' });
			}
			if (fmt === 'webm' || fmt === 'all') {
				const out = join(dir, `${name}.webm`);
				write(out, '');
				ffmpeg(input, fps, out, ['-c:v', 'libvpx-vp9', '-pix_fmt', 'yuv420p', '-b:v', '0', '-crf', '32', '-row-mt', '0']);
				files.push({ path: display(cwd, out), format: 'webm', width: size[0], height: size[1], frames: count, fps, encoder: 'ffmpeg libvpx-vp9' });
			}
		} else if (fmt === 'mp4' || fmt === 'all') {
			const out = join(dir, `${name}.mp4`);
			write(out, muxMjpeg(jpegs, size[0], size[1], fps));
			files.push({ path: display(cwd, out), format: 'mp4', width: size[0], height: size[1], frames: count, fps, encoder: 'built-in Motion JPEG' });
		}
	} finally {
		rmSync(work, { recursive: true, force: true });
	}
	return { json: { files, template: t.id, size: sizeId, theme, seed, ffmpeg: ff }, text: files.map((f) => `${f.path}  ${f.width}x${f.height}${f.frames ? `, ${f.frames} frames at ${f.fps} fps` : ''}${f.encoder ? ` (${f.encoder})` : ''}`).join('\n') };
}

export type LoopRequest = { template: string; size: string; seed: number; theme?: string; seconds?: number; fps?: number };

export async function renderVideo(q: LoopRequest): Promise<{ still: Buffer }> {
	const { t, size } = loopOf(q);
	const r = await rasterizeScene(await drawScene(videoFrame(t, size, stillAt(t), q.seed, q.theme)));
	return { still: r.png };
}
renderVideo.mp4 = async (q: LoopRequest, work: string): Promise<Buffer> => {
	const { t, size, fps, seconds } = loopOf(q);
	const count = Math.round(fps * seconds);
	for (let i = 0; i < count; i++) write(join(work, `frame-${String(i + 1).padStart(4, '0')}.png`), (await rasterizeScene(await drawScene(videoFrame(t, size, i / count, q.seed, q.theme, seconds)))).png);
	const out = join(work, 'loop.mp4');
	encodeMp4(join(work, 'frame-%04d.png'), fps, out);
	return readFileSync(out);
};
function loopOf(q: LoopRequest) {
	const d = videoDoc();
	const t = d.templates.find((x) => x.id === q.template);
	if (!t) throw unknown('template', q.template, d.templates.map((x) => x.id));
	const size = d.sizes[q.size];
	if (!size) throw unknown('size', q.size, Object.keys(d.sizes));
	return { t, size, fps: q.fps ?? d.fps, seconds: q.seconds ?? d.seconds };
}
function ffmpeg(input: string, fps: number, out: string, codec: string[]) {
	const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(fps), '-i', input, ...codec, '-threads', '1', out], { encoding: 'utf8' });
	if (r.status !== 0) throw new Error(`ffmpeg failed: ${r.stderr || r.error?.message}`);
}
export function encodeMp4(input: string, fps: number, out: string) {
	ffmpeg(input, fps, out, ['-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', '-movflags', '+faststart', '-bitexact']);
}
