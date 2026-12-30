const P = (index, box, o = {}) => ({ type: 'photo', index, box, ...o });
const text = (slot, face, size, leading, o = {}) => ({ type: 'text', slot, face, size, leading, ...o });
const stack = (box, items, o = {}) => ({ type: 'stack', box, items, ...o });
const ribbon = (route, o = {}) => ({ type: 'ribbon', id: 'ribbon', route, scheme: '$scheme', ...o });
const rule = (id, x, y, w, u, o = {}) => ({ type: 'rect', id, box: [x, y, w, Math.max(1, 1.5 * u)], fill: '$line', ...o });
const LEADING = 1.12;
const LOGO = 359.341 / 200;

function canvas(c, margin) {
	const r = c.W / c.H;
	let shape = r > 2.4 ? 'strip' : r > 1.2 ? 'wide' : r > 0.95 ? 'square' : r > 0.7 ? 'portrait' : 'story';
	const bars = (c.avoid ?? []).filter((z) => z.x <= 0 && z.w >= c.W - 1);
	const sides = (c.avoid ?? []).filter((z) => z.y <= 0 && z.h >= c.H - 1);
	const corners = (c.avoid ?? []).filter((z) => !bars.includes(z) && !sides.includes(z));
	const top = Math.max(0, ...bars.filter((z) => z.y <= 0).map((z) => z.h));
	const foot = Math.min(c.H, ...bars.filter((z) => z.y > 0).map((z) => z.y));
	const safe = c.safe ?? (top > 100 ? { x: 0, y: top, w: c.W, h: foot - top } : undefined);
	let u = shape === 'wide' ? Math.min(c.W / 1200, c.H / 630) : c.W / 1080;
	let m = margin * u;
	let frame = [m, m, c.W - 2 * m, c.H - 2 * m];
	if (safe) {
		const x = Math.max(m, safe.x + 24);
		const y = Math.max(m, safe.y + 16);
		frame = [x, y, Math.min(c.W - m, safe.x + safe.w - 24) - x, Math.min(c.H - m, safe.y + safe.h - 32) - y];
		if (safe.w / safe.h > 2.4) shape = 'strip';
	}
	let logoX;
	if (shape === 'strip') {
		const h = safe ? safe.h : c.H;
		const w = safe ? safe.w : c.W;
		u = safe ? 1.4 : Math.min(h / 500, w / 1200) ** 0.5;
		m = safe ? 24 : Math.min(48, Math.max(24, h * 0.1 + 8));
		if (!safe) {
			const y = Math.max(m, top + 8);
			const b = Math.min(c.H - m, foot - 8);
			const l = Math.max(m, ...sides.filter((z) => z.x <= 0).map((z) => z.w + 8));
			const e = Math.min(c.W - m, ...sides.filter((z) => z.x > 0).map((z) => z.x - 8));
			frame = [l, y, e - l, b - y];
			logoX = l;
		}
		for (const z of corners) {
			if (z.x < c.W / 2) frame = [z.x + z.w + 20, frame[1], frame[0] + frame[2] - (z.x + z.w + 20), frame[3]];
			else frame = [frame[0], frame[1], Math.min(frame[2], z.x - 16 - frame[0]), frame[3]];
		}
	} else {
		const z = corners.find((k) => k.x > c.W / 2);
		if (z) frame = [frame[0], frame[1], frame[2], Math.min(frame[3], z.y - 24 - frame[1])];
	}
	const [x, y, w, h] = frame;
	return { ...c, safe, shape, u, m, frame, x, y, w, h, r: x + w, b: y + h, cx: x + w / 2, cy: y + h / 2, f: c.floor ?? 0, logoX: logoX ?? x };
}
const done = (v, layers) => ({ layers: layers.filter(Boolean), frame: v.frame, unit: v.shape === 'strip' ? Math.max(0.62, v.u) : v.u });
const k = (v) => (v.shape === 'strip' ? Math.max(0.72, v.safe ? v.u : Math.min(1, v.u)) : v.u);

const ROW_H = 44;
function logo(v, corner, o = {}) {
	const h = ROW_H * k(v);
	const w = h * LOGO;
	const left = corner.endsWith('left');
	const right = corner.endsWith('right');
	const x = left ? (v.shape === 'strip' && !v.safe ? v.logoX : v.x) : right ? v.r - w : v.cx - w / 2;
	return { type: 'logo', lockup: 'horizontal', color: '$mark', corner, align: left ? 'left' : right ? 'right' : 'center', box: [x, corner.startsWith('top') ? v.y : v.b - h, w, h], ...o };
}
function address(v, corner, o = {}) {
	const size = Math.max(v.f, 22 * k(v));
	const w = Math.min(420 * k(v), v.w / 2);
	const left = corner.endsWith('left');
	const right = corner.endsWith('right');
	const cap = size * 0.7;
	const x = left ? v.x : right ? v.r - w : v.cx - w / 2;
	const top = corner.startsWith('top') ? v.y + (ROW_H * k(v) - cap) / 2 : v.b - (ROW_H * k(v) + cap) / 2;
	return { type: 'text', slot: 'url', face: 'label', size, leading: size * 1.34, x, top, w, align: left ? 'left' : right ? 'right' : 'center', maxLines: 1, min: Math.max(v.f, size * 0.8), corner, color: '$soft', ...o };
}
const key = (v, gap, o = {}) => ({ type: 'button', slot: 'cta', w: 216 * v.u, h: 76 * v.u, size: Math.max(v.f, 24 * v.u), gap: gap * v.u, fill: '$action', color: '$actionFg', ...o });
const head = (v, size, o = {}) => text(o.slot ?? 'headline', 'display', size * v.u, size * LEADING * v.u, { gap: 0, color: '$fg', ...o });
const copy = (v, gap, o = {}) => {
	const px = Math.max(v.f, (o.px ?? 32) * v.u);
	const { px: _, ...rest } = o;
	return text(o.slot ?? 'body', 'body', px, px * 1.5, { gap: gap * v.u, color: '$soft', ...rest });
};
const label = (v, slot, gap, o = {}) => {
	const px = Math.max(v.f, 24 * v.u);
	return text(slot, 'label', px, px * 1.34, { gap: gap * v.u, maxLines: 1, color: '$accent', ...o });
};
const stripHead = (v) => {
	const h = v.safe ? v.safe.h * 1.55 : v.H;
	const pts = [[120, 20], [191, 28], [396, 36], [500, 44], [900, 68]];
	for (let i = 1; i < pts.length; i++) if (h <= pts[i][0]) return pts[i - 1][1] + ((pts[i][1] - pts[i - 1][1]) * (h - pts[i - 1][0])) / (pts[i][0] - pts[i - 1][0]);
	return 68;
};

const LOW = [{ x: 1.4, y: 0.1, w: 0.8 }, { x: 1.12, y: 0.5, w: 0.8 }, { x: 1.02, y: 0.85, w: 0.8 }, { x: 1.1, y: 1.3, w: 0.7 }];
const HEAD = { wide: 88, square: 128, portrait: 136, story: 140 };
const headSize = (v, less = 0) => (HEAD[v.shape] ?? 80) - less;

function opening(c, { cta = false, margin = 64 } = {}) {
	const v = canvas(c, margin);
	const u = v.u;
	if (v.shape === 'strip') return stripStatement(c, cta);
	const wide = v.shape === 'wide';
	const words = wide ? v.w * 0.6 : v.w;
	const scale = wide ? 1 : v.shape === 'story' ? 1 : 1.1;
	return done(v, [
		ribbon(cta && wide ? 'side' : 'lead', { scale, ...(cta && wide ? {} : { spare: 'rise' }), ...(cta && !wide ? { box: [0, -0.1 * v.H, v.W, v.H] } : {}) }),
		logo(v, 'top-left'),
		stack([v.x, v.y + v.h * (wide ? 0.24 : 0.42), words, v.h * (wide ? 0.76 : 0.58)], [
			c.has('label') && label(v, 'label', 0),
			head(v, headSize(v), { gap: c.has('label') ? 48 * u : 0, maxLines: 4 }),
			copy(v, wide ? 52 : 60, { w: Math.min(words, 800 * u), maxLines: 4, px: wide ? 26 : 32 }),
			cta && key(v, wide ? 48 : 60),
		].filter(Boolean), { valign: 'bottom', grow: words }),
	]);
}

const LEANS = [-2, 1.6, -1, 2.4, -1.6];
const TONES = ['blue', 'cream', 'ink', 'beige', 'blue'];
const SIZES = [[428, 548], [392, 502], [428, 548], [384, 492], [428, 548]];
const STAMP_SLOTS = [1, 2, 3, 4, 5].map((n) => `stamp-${n}`);
function stampRow(v, slots, box, skip = 0, short = false) {
	const [x, y, w, h] = box;
	const lap = 10;
	const total = slots.reduce((sum, _, i) => sum + SIZES[i][0], 0) - lap * (slots.length - 1);
	const s = Math.min(w / total, h / 572);
	let at = x + (w - total * s) / 2;
	return slots.map((slot, i) => {
		const [sw, sh] = SIZES[i];
		const layer = { type: 'stamp', id: slot, ...(short ? { short } : {}), title: slot, tone: TONES[i + skip], scheme: '$scheme', lean: LEANS[i + skip], box: [at, y + (h - sh * s) / 2, sw * s, sh * s], over: STAMP_SLOTS.filter((n) => n !== slot) };
		at += (sw - lap) * s;
		return layer;
	});
}
const givenStamps = (c, max = 5) => {
	const given = STAMP_SLOTS.filter((n) => c.has(n)).slice(0, max);
	return given.length ? given : STAMP_SLOTS.slice(0, Math.min(3, max));
};

function stampsPost(c) {
	const v = canvas(c, 64);
	const u = v.u;
	if (v.shape === 'strip') return stripStamps(c);
	const wide = v.shape === 'wide';
	const story = v.shape === 'story';
	const slots = givenStamps(c, 5);
	const split = wide || slots.length <= 3 ? 0 : Math.ceil(slots.length / 2);
	const size = headSize(v, wide ? 24 : 36);
	const top = v.y + (wide ? 84 : story ? 170 : 104) * u;
	const headH = size * LEADING * (wide ? 1.1 : 2) * u;
	const from = top + headH + (wide ? 8 : 20) * u;
	const area = [v.x - 24 * u, from, v.w + 48 * u, v.b + 24 * u - from];
	const half = area[3] / 2;
	const rows = split ? [stampRow(v, slots.slice(0, split), [area[0], area[1], area[2], half]), stampRow(v, slots.slice(split), [area[0], area[1] + half, area[2], half], split)] : [stampRow(v, slots, area)];
	return done(v, [
		{ type: 'sky', id: 'sky', sky: 'dusk', scheme: '$scheme' },
		logo(v, 'top-left'),
		stack([v.x, top, v.w, headH], [head(v, size, { maxLines: wide ? 1 : 2 })], { valign: 'top', grow: v.w }),
		...rows.flat(),
	]);
}

function stampPost(c, { cta = false } = {}) {
	const v = canvas(c, 64);
	const u = v.u;
	if (v.shape === 'strip') return stripStamps(c, cta);
	const wide = v.shape === 'wide';
	const story = v.shape === 'story';
	const sh = wide ? v.h * 0.94 : v.h * (story ? 0.52 : 0.58);
	const sw = Math.min((sh * 428) / 548, v.w * 0.7);
	const box = wide ? [v.r - sw - 12 * u, v.y + (v.h - sh) / 2, sw, sh] : [v.r - sw - 12 * u, v.y + (story ? 40 : 0) * u, sw, sh];
	const words = wide ? [v.x, v.y + 88 * u, v.r - sw - 72 * u - v.x, v.h - 88 * u] : [v.x, v.y + sh + 72 * u, v.w, v.h - sh - 72 * u];
	return done(v, [
		logo(v, 'top-left'),
		{ type: 'stamp', id: 'stamp', title: 'stamp-title', text: 'stamp-text', tone: '$stamp', scheme: '$scheme', lean: 2.4, box },
		stack(words, [head(v, headSize(v, wide ? 20 : 24), { maxLines: wide ? 4 : 3 }), copy(v, 56, { maxLines: 3, w: 820 * u, px: wide ? 26 : 32 }), cta && key(v, 60)].filter(Boolean), { valign: 'bottom', grow: words[2] }),
	]);
}

function coverPost(c) {
	const v = canvas(c, 64);
	const u = v.u;
	if (v.shape === 'strip') return stripStatement(c, false);
	const wide = v.shape === 'wide';
	const m = (wide ? 40 : 56) * u;
	const safe = v.shape === 'story' ? [v.x - 8 * u, v.y, v.w + 16 * u, v.h] : [m, m, v.W - 2 * m, v.H - 2 * m];
	const pad = (wide ? 56 : 72) * u;
	const inner = { ...v, x: safe[0] + pad, y: safe[1] + pad, w: safe[2] - 2 * pad, h: safe[3] - 2 * pad, r: safe[0] + safe[2] - pad, b: safe[1] + safe[3] - pad };
	return done(v, [
		{ type: 'sky', id: 'sky', sky: 'close', scheme: '$scheme' },
		{ type: 'stamp', id: 'cover', art: 'curl', sheet: '$cover', ink: '$coverInk', scheme: '$scheme', box: safe, required: true, bleeds: false },
		{ ...logo(inner, 'top-left'), over: ['cover'] },
		stack([inner.x, inner.y + inner.h * 0.4, inner.w * (wide ? 0.72 : 1), inner.h * 0.6], [head(v, headSize(v, 12), { maxLines: 4 }), copy(v, 56, { maxLines: 3, px: wide ? 26 : 32 })], { valign: 'bottom', grow: inner.w * (wide ? 0.72 : 1), over: ['cover'] }),
	]);
}

function statPost(c) {
	const v = canvas(c, 64);
	const u = v.u;
	const wide = v.shape === 'wide' || v.shape === 'strip';
	const size = wide ? 220 : v.shape === 'story' ? 360 : 320;
	const tall = Math.min(v.W * 0.525, v.H * 0.42);
	return done(v, [
		{ type: 'drawing', id: 'wave', art: 'voice', box: wide ? [v.W * 0.52, 0, v.W * 0.48, v.H] : [v.W - tall * 1.07, v.shape === 'story' ? v.y : 0, tall * 1.07, tall], fade: 'left', ink: '$accent', paper: '$ground' },
		logo(v, 'top-left'),
		stack([v.x, v.y + v.h * 0.45, wide ? v.w * 0.46 : v.w, v.h * 0.55], [head(v, size, { slot: 'value', maxLines: 1 }), copy(v, size * 0.24, { slot: 'label', px: wide ? 28 : 40, w: 760 * u, maxLines: 3, color: '$fg' })], { valign: 'bottom', grow: wide ? v.w * 0.46 : v.w }),
	]);
}

function quotePost(c) {
	const v = canvas(c, 64);
	const u = v.u;
	const wide = v.shape === 'wide' || v.shape === 'strip';
	const size = wide ? 64 : v.shape === 'story' ? 100 : 88;
	const person = Math.max(v.f, 28 * u);
	return done(v, [
		{ type: 'drawing', id: 'curl', art: 'curl', box: wide ? [v.W * 0.72, 0, v.W * 0.28, v.H * 0.62] : [v.W * 0.2, 0, v.W * 0.8, v.H * 0.5], ink: '$accent', paper: '$ground' },
		logo(v, 'top-left'),
		stack([v.x, v.y + v.h * 0.25, v.w * (wide ? 0.72 : 0.96), v.h * 0.75], [
			head(v, size, { slot: 'quote', maxLines: 7 }),
			text('name', 'medium', person, person * 1.5, { gap: 76 * u, color: '$fg', maxLines: 1 }),
			text('role', 'body', person, person * 1.5, { gap: 24 * u, color: '$soft', maxLines: 1 }),
		], { valign: 'bottom', grow: v.w * (wide ? 0.72 : 0.96) }),
	]);
}

function rowsPost(c, kind) {
	const v = canvas(c, 64);
	const u = v.u;
	const wide = v.shape === 'wide' || v.shape === 'strip';
	const max = wide ? 4 : 5;
	const all = [1, 2, 3, 4, 5].map((n) => `${kind}-${n}`);
	const given = all.filter((n) => c.has(n)).slice(0, max);
	const slots = given.length ? given : all.slice(0, 3);
	const area = wide ? [v.x + v.w * 0.5, v.y, v.w * 0.5, v.h] : [v.x, v.b - slots.length * 132 * u, v.w, slots.length * 132 * u];
	const rowH = Math.min(132 * u, area[3] / slots.length);
	const top = area[1] + area[3] - rowH * slots.length;
	const size = Math.max(v.f, (wide ? 28 : 36) * u);
	const box = (kind === 'step' ? 52 : 36) * u;
	const rows = slots.flatMap((slot, i) => {
		const n = slot.slice(kind.length + 1);
		const y = top + i * rowH;
		const mid = y + rowH / 2;
		const words = text(slot, 'body', size, size * 1.3, { id: slot, x: area[0] + (kind === 'step' ? box + 28 * u : 0), top: mid - size * 0.35, w: area[2] - box - 40 * u, color: '$fg', maxLines: 1 });
		if (kind === 'step') {
			const num = Math.max(v.f, 24 * u);
			return [
				i > 0 && rule(`rule-${n}`, area[0], y, area[2], u),
				{ type: 'panel-box', id: `box-${n}`, kind: 'button', box: [area[0], mid - box / 2, box, box], fill: '$action' },
				{ type: 'text', id: `n-${n}`, slot: `n-${n}`, text: String(i + 1), face: 'medium', size: num, leading: num * 1.3, x: area[0], top: mid - num * 0.35, w: box, align: 'center', color: '$actionFg', over: [`box-${n}`] },
				words,
			];
		}
		const x = area[0] + area[2] - box;
		return [
			rule(`rule-${n}`, area[0], y, area[2], u),
			words,
			{ type: 'panel-box', id: `box-${n}`, kind: 'button', box: [x, mid - box / 2, box, box], fill: '$action' },
			{ type: 'path', id: `tick-${n}`, d: `M${x + box * 0.27} ${mid + box * 0.02}L${x + box * 0.43} ${mid + box * 0.18}L${x + box * 0.73} ${mid - box * 0.17}`, stroke: '$actionFg', strokeWidth: Math.max(1.5, box * 0.07) },
		];
	});
	const left = wide ? v.w * 0.44 : v.w;
	return done(v, [
		logo(v, 'top-left'),
		stack([v.x, v.y + 110 * u, left, (wide ? v.b : top - 48 * u) - v.y - 110 * u], [head(v, headSize(v, wide ? 20 : 20), { maxLines: 4 }), copy(v, 52, { maxLines: 3, w: 820 * u, px: wide ? 26 : 32 })], { valign: wide ? 'bottom' : 'top', grow: left }),
		...rows,
	]);
}

function windowPost(c, { cta = false } = {}) {
	const v = canvas(c, 64);
	const u = v.u;
	if (v.shape === 'strip') return stripStatement(c, cta);
	const wide = v.shape === 'wide';
	const line = Math.max(1, 1.5 * u);
	const bar = 44 * u;
	const box = wide ? [v.x + v.w * 0.46, v.y, v.w * 0.54, v.h] : [v.x, v.b - v.h * 0.52, v.w, v.h * 0.52];
	const words = wide ? [v.x, v.y + 90 * u, v.w * 0.42, v.h - 90 * u] : [v.x, v.y + 96 * u, v.w, v.h * 0.48 - 96 * u - 48 * u];
	return done(v, [
		ribbon(wide ? 'side' : LOW),
		logo(v, 'top-left'),
		{ type: 'panel-box', id: 'window', box, fill: '$card', stroke: '$edge', over: ['ribbon'] },
		{ type: 'rect', id: 'bar', box: [box[0] + line, box[1] + bar, box[2] - 2 * line, line], fill: '$line', over: ['window', 'ribbon'] },
		P(0, [box[0] + line, box[1] + bar + line, box[2] - 2 * line, box[3] - bar - 2 * line], { id: 'picture', over: ['window', 'ribbon'] }),
		stack(words, [head(v, headSize(v, wide ? 24 : 24), { maxLines: 4 }), copy(v, 48, { maxLines: 3, w: 820 * u, px: wide ? 26 : 30 }), cta && key(v, 56)].filter(Boolean), { valign: wide ? 'bottom' : 'top', grow: words[2] }),
	]);
}

function offerAd(c) {
	const v = canvas(c, 64);
	const u = v.u;
	const wide = v.shape === 'wide' || v.shape === 'strip';
	const w = wide ? v.w * 0.48 : v.w;
	const pad = (wide ? 40 : 56) * u;
	const card = { type: 'card', id: 'card', w, pad, fill: '$card', items: [
		label(v, 'plan', 0),
		head(v, wide ? 72 : 112, { slot: 'price', gap: 44 * u, maxLines: 1 }),
		copy(v, 48, { maxLines: 3, px: wide ? 24 : 30 }),
		key(v, 48),
	] };
	return done(v, [
		ribbon(wide ? 'side' : LOW),
		logo(v, 'top-left'),
		stack(wide ? [v.x, v.y + v.h * 0.35, v.w * 0.46, v.h * 0.65] : [v.x, v.y + 120 * u, v.w, v.h * 0.4], [head(v, headSize(v, wide ? 16 : 24), { maxLines: 3 })], { valign: wide ? 'bottom' : 'top', grow: wide ? v.w * 0.46 : v.w }),
		stack(wide ? [v.r - w, v.y, w, v.h] : [v.x, v.y + v.h * 0.45, w, v.h * 0.55], [card], { valign: 'bottom' }),
	]);
}

function stripStatement(c, withButton = false) {
	const v = canvas(c, 48);
	const s = stripHead(v);
	if (!v.safe && v.H < 140) {
		const mark = v.H * 0.3 * LOGO;
		const from = v.x + mark + v.H * 0.32;
		const room = v.W * 0.72 - from;
		return done(v, [
			ribbon('side', { scale: 0.5 }),
			{ type: 'logo', lockup: 'horizontal', color: '$mark', corner: 'top-left', align: 'left', box: [v.x, (v.H - v.H * 0.3) / 2, mark, v.H * 0.3] },
			stack([from, 0, room, v.H], [head({ ...v, u: 1 }, Math.max(v.f, v.H * 0.27), { maxLines: 2 })], { valign: 'center', grow: room }),
		]);
	}
	const inner = v.safe ? v.w : Math.min(v.w * 0.6, 1100);
	return done(v, [
		ribbon(v.H > 240 && c.has('body') ? 'side' : 'lead', { scale: Math.max(0.35, Math.min(1, v.H / 700)) }),
		logo(v, 'top-left'),
		stack([v.x, v.y + ROW_H * k(v) + 8, inner, v.h - ROW_H * k(v) - 8], [
			head({ ...v, u: 1 }, s, { maxLines: 2 }),
			v.H > 240 && copy({ ...v, u: Math.max(0.5, v.u * 0.8) }, 28, { maxLines: 2 }),
			withButton && { type: 'button', slot: 'cta', w: 160, h: Math.max(40, v.f * 2.4), size: Math.max(v.f, 14), gap: s * 0.4, fill: '$action', color: '$actionFg' },
		].filter(Boolean), { valign: 'bottom', grow: inner }),
	]);
}

function stripStamps(c, withButton = false) {
	const v = canvas(c, 48);
	const s = stripHead(v);
	const slots = givenStamps(c, 5);
	const lone = c.has('stamp-title');
	const rowH = v.safe ? v.safe.h * 0.96 : v.H * 0.8;
	const total = slots.reduce((sum, _, i) => sum + SIZES[i][0], 0);
	const rw = Math.min(v.w * 0.54, (rowH / 560) * total);
	const words = v.w - rw - 32;
	return done(v, [
		{ type: 'sky', id: 'sky', sky: 'dusk', scheme: '$scheme', box: [0, 0, v.W, v.H * 1.5] },
		logo(v, 'top-left'),
		stack([v.x, v.y + ROW_H * k(v) + 8, words, v.h - ROW_H * k(v) - 8], [head({ ...v, u: 1 }, s, { maxLines: 2 }), withButton && { type: 'button', slot: 'cta', w: 160, h: Math.max(40, v.f * 2.4), size: Math.max(v.f, 14), gap: s * 0.4, fill: '$action', color: '$actionFg' }].filter(Boolean), { valign: 'center', grow: words }),
		...(lone ? [] : stampRow(v, slots, [v.r - rw, v.y + (v.h - rowH) / 2, rw, rowH], 0, true)),
	]);
}

function og(c) {
	if (c.has('headline') || c.has('body')) return opening(c);
	const v = canvas(c, 64);
	const lw = Math.min(v.w * 0.24, 260 * v.u);
	return done(v, [ribbon('lead'), { type: 'logo', lockup: 'horizontal', color: '$mark', box: [v.x, v.b - lw / LOGO, lw, lw / LOGO], align: 'left', corner: 'bottom-left', required: true }]);
}

const mark = (share, ratio, lockup = 'mark', ground) => (c) => {
	const s = Math.min(c.W / share[0], c.H / share[1]);
	const w = ratio[0] * s;
	const h = ratio[1] * s;
	return { layers: [...(ground ? [ribbon(ground)] : []), { type: 'logo', lockup, color: '$mark', box: [(c.W - w) / 2, (c.H - h) / 2, w, h], align: 'center', required: true }], frame: [c.W * 0.08, c.H * 0.08, c.W * 0.84, c.H * 0.84], unit: Math.min(c.W, c.H) / 1080 };
};

export const LAYOUTS = {
	'post-statement': (c) => opening(c),
	'post-stamps': stampsPost,
	'post-stamp': (c) => stampPost(c),
	'post-cover': coverPost,
	'post-stat': statPost,
	'post-list': (c) => rowsPost(c, 'item'),
	'post-steps': (c) => rowsPost(c, 'step'),
	'post-quote': quotePost,
	'post-window': (c) => windowPost(c),
	'ad-statement': (c) => opening(c, { cta: true }),
	'ad-stamp': (c) => stampPost(c, { cta: true }),
	'ad-window': (c) => windowPost(c, { cta: true }),
	'ad-offer': offerAd,
	'banner-statement': (c) => opening(c),
	'banner-stamps': (c) => (c.W / c.H > 2.4 ? stripStamps(c) : stampsPost(c)),
	avatar: mark([400, 400], [184, 184]),
	'logo-background': mark([600, 600], [240, 240 / LOGO], 'horizontal'),
	'logo-primary': mark([1920, 1080], [560, 560 / LOGO], 'horizontal'),
	og,
	story: (c) => opening(c, { cta: true }),
};
