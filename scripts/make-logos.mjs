import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const read = (file) => [...readFileSync(join(root, 'brand', 'logo', 'source', file), 'utf8').matchAll(/<path\b[^>]*\bd="([^"]+)"/g)].map((m) => m[1]);
const [ground, ...bars] = read('mark.svg');
const [letters] = read('wordmark.svg');

const COLORS = { blue: '#4F6AAE', night: '#0C1230', white: '#FFFFFF', pale: '#EEF1FA' };
const TONES = {
	color: { ground: COLORS.blue, bars: COLORS.pale, letters: COLORS.blue },
	ink: { ground: COLORS.night, bars: COLORS.white, letters: COLORS.night },
	white: { ground: COLORS.white, bars: COLORS.night, letters: COLORS.white },
};
const mark = (t) => `<path fill="${t.ground}" d="${ground}"/><path fill="${t.bars}" d="${bars.join('')}"/>`;
const word = (t) => `<path fill="${t.letters}" d="${letters}"/>`;
const lockups = {
	mark: { w: 32, h: 32, body: mark, title: 'Init mark' },
	horizontal: { w: 359.341, h: 200, body: word, title: 'Init' },
};
const svg = (w, h, body, title) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`;

const out = join(root, 'brand', 'logo', 'svg');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const written = [];
const write = (name, text) => {
	writeFileSync(join(out, name), text);
	written.push(name);
};
for (const [name, l] of Object.entries(lockups)) for (const [tone, t] of Object.entries(TONES)) write(`${name}-${tone}.svg`, svg(l.w, l.h, l.body(t), l.title));
const square = (size, t) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32">${mark(t)}</svg>\n`;
write('favicon.svg', square(64, TONES.color));
write('avatar-blue.svg', square(600, TONES.color));
write('avatar-night.svg', square(600, TONES.ink));
write('avatar-white.svg', square(600, TONES.white));

writeFileSync(
	join(root, 'registry', 'lib', 'logos.ts'),
	`export type LogoVariant = 'mark' | 'horizontal'
export const LOGO_VARIANTS: LogoVariant[] = ['mark', 'horizontal']
export const LOGO_SIZE: Record<LogoVariant, { width: number; height: number }> = { mark: { width: 32, height: 32 }, horizontal: { width: 359.341, height: 200 } }
export const LOGO_PATHS = {
	ground: ${JSON.stringify(ground)},
	bars: ${JSON.stringify(bars)},
	letters: ${JSON.stringify(letters)},
}
`,
);
console.log(`logos: ${written.length} files -> brand/logo/svg, registry/lib/logos.ts`);
