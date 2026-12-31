import { generator } from './scene.js';
export const OBJECTS = ['lock', 'key', 'laptop', 'licenses', 'servers'];
export const WAVES = ['voice', 'field', 'peak'];
export const SEALS = ['swirl', 'net', 'rays'];
export const DRAWINGS = [...OBJECTS, ...WAVES, 'curl', ...SEALS];
export const threads = () => generator('threads');
const WORDS = [
    [/password|access|sign|login|key|identity|sso|mfa|people back/i, 'key'],
    [/device|laptop|hardware|computer|phone|onboard|new hire/i, 'laptop'],
    [/licen[sc]e|seat|saas|software|app\b|apps|cost|spend/i, 'licenses'],
    [/server|backup|disk|storage|cloud|data|migrat|network/i, 'servers'],
    [/secur|certificate|threat|lock|audit|complian|risk|vpn|protect/i, 'lock'],
    [/call|voice|talk|speak|phone/i, 'voice'],
    [/parallel|many|scale|project/i, 'field'],
    [/simulat|dry run|test|change|approve/i, 'peak'],
];
export const drawingFor = (words, index = 0) => WORDS.find(([r]) => r.test(words))?.[1] ?? OBJECTS[index % OBJECTS.length];
export async function drawingSvg(art, box, o) {
    const mod = await threads();
    const [x, y, w, h] = box;
    const cx = x + w / 2;
    const cy = y + h / 2;
    const f = (n) => String(Math.round(n * 100) / 100);
    if (typeof art === 'string' && WAVES.includes(art)) {
        const k = Math.max(w / 396, h / 516);
        return `<clipPath id="${o.id}"><rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"/></clipPath><g clip-path="url(#${o.id})"><g transform="translate(${f(cx - 198 * k)} ${f(cy - 258 * k)}) scale(${k.toFixed(4)})" fill="none" stroke="${o.ink}" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">${mod.waveLines(art, o.turn ?? 0).map((l) => `<path d="${mod.wavePath(l)}"/>`).join('')}</g></g>`;
    }
    if (art === 'curl') {
        const lines = mod.curlLines(w, h, o.turn ?? 0);
        return `<g transform="translate(${f(x)} ${f(y)})" fill="none" stroke="${o.ink}" stroke-linecap="round" stroke-width="${f(o.unit ?? 1)}">${lines.map((l) => {
            const mean = l.tone.reduce((s, v) => s + v, 0) / Math.max(1, l.tone.length);
            return `<path stroke-opacity="${(0.12 + 0.88 * mean).toFixed(2)}" d="${Array.from(l.x, (px, i) => `${i ? 'L' : 'M'}${f(px)} ${f(l.y[i])}`).join('')}"/>`;
        }).join('')}</g>`;
    }
    if (typeof art === 'string' && SEALS.includes(art)) {
        const s = mod.sealPaths(art);
        const k = Math.min(w, h) / 2000;
        return `<g transform="translate(${f(cx)} ${f(cy)}) scale(${k.toFixed(4)})" ${s.fill ? `fill="${o.ink}"` : `fill="none" stroke="${o.ink}" stroke-width="${s.width}" stroke-linecap="round" stroke-linejoin="round"`}>${s.turns.map((t) => `<path d="${s.d}" transform="rotate(${f(t)})"/>`).join('')}</g>`;
    }
    if (typeof art === 'string' && !OBJECTS.includes(art))
        throw new Error(`Unknown drawing \`${art}\`. Choose from: ${DRAWINGS.join(', ')}, or pass your own parts.`);
    const model = mod.threadModel(art);
    const size = Math.min(w / 320, h / 264);
    const ops = mod.threadOps(model, { x: cx, y: cy, size, turn: o.turn ?? -0.55, ...(o.pitch !== undefined ? { pitch: o.pitch } : {}) });
    return mod.threadsSvg(ops, o.paper, o.ink, Math.max(0.8, Math.min(3, size / 1.3)), size);
}
