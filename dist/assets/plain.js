import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCanvas, loadImage } from '@napi-rs/canvas';
import { brand, packageRoot } from '../lib/brand.js';
import { drawRibbon, skyStops } from './ribbon.js';
import { logoSvg } from './scene.js';
import { drawingSvg, OBJECTS } from './threads.js';
const CUT = 'clip-path: polygon(0 0, calc(100% - var(--cut)) 0, 100% var(--cut), 100% 100%, 0 100%)';
const type = (step, weight = 'display') => `font: var(--ds-font-weight-${weight}) var(--ds-text-${step}) / var(--ds-text-${step}-leading) var(--ds-font-heading); letter-spacing: var(--ds-tracking-display); text-wrap: balance`;
const CSS = `body { margin: 0; background: var(--ds-color-surface); color: var(--ds-color-fg); font: var(--ds-font-weight-regular) var(--ds-text-body) / var(--ds-text-body-leading) var(--ds-font-text); -webkit-font-smoothing: antialiased }
main { overflow: hidden }
h1, h2, h3, p, ul, figure, blockquote { margin: 0; padding: 0 }
ul { list-style: none }
.section { padding-block: var(--ds-layout-section) }
.wrap { box-sizing: border-box; width: 100%; max-width: var(--ds-layout-page); margin-inline: auto; padding-inline: var(--ds-layout-gutter) }
.lead-in { max-width: 48rem }
.lead-in h2 { ${type('heading-1')} }
.lead-in .text { margin-top: 24px }
.text { max-width: var(--ds-layout-measure); font-size: var(--ds-text-body-lg); line-height: var(--ds-text-body-lg-leading); color: var(--ds-color-fg-soft); text-wrap: pretty }
.label { margin-bottom: 16px; font-size: var(--ds-text-label); font-weight: var(--ds-font-weight-medium); color: var(--ds-color-fg-accent) }
.row { display: flex; flex-wrap: wrap; align-items: center; gap: 12px }
.btn { --cut: 9px; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; height: var(--ds-size-control-md); padding: 0 16px; border: 0; background: var(--ds-color-action-primary); color: var(--ds-color-action-primary-fg); font: var(--ds-font-weight-medium) var(--ds-text-ui) / 1 var(--ds-font-text); text-decoration: none; cursor: pointer; ${CUT}; transition: background-color var(--ds-duration-micro) var(--ds-easing-out), transform var(--ds-duration-micro) var(--ds-easing-out) }
.btn:active { transform: scale(0.97) }
.btn.quiet { background: var(--ds-color-surface-subtle); color: var(--ds-color-fg) }
.btn.light { background: var(--ds-color-white); color: var(--ds-color-night) }
a:focus-visible, summary:focus-visible { outline: var(--ds-border-focus) solid var(--ds-color-edge-focus); outline-offset: 2px }
.btn:focus-visible { outline: var(--ds-border-focus) solid currentColor; outline-offset: -4px }
.bar { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between; gap: 24px; height: var(--ds-size-header) }
.bar nav { display: flex; gap: 32px; margin-left: auto }
.bar nav a, .links a { color: var(--ds-color-fg-soft); text-decoration: none; transition: color var(--ds-duration-micro) var(--ds-easing-out) }
.brand { display: flex; align-items: center; height: 40px; color: inherit }
.brand svg { display: block }
.hero { position: relative; isolation: isolate; display: flex; flex-direction: column; min-height: 900px; overflow: hidden; background: var(--ds-gradient-lead) }
.hero h1 { ${type('hero')} }
.hero .words { margin-top: auto; padding-top: 256px; padding-bottom: 64px }
.hero .words .text, .hero .words .row { margin-top: 32px }
.ribbon { position: absolute; inset: 0; z-index: -1; width: 100%; height: 100%; object-fit: cover; pointer-events: none }
[data-theme="dark"] .ribbon.by-day, .ribbon.by-night { display: none }
[data-theme="dark"] .ribbon.by-night { display: block }
.dusk { background: var(--ds-gradient-dusk) }
.close { background: var(--ds-gradient-close) }
.foot { padding-top: 40px; overflow: hidden; background: var(--ds-gradient-foot) }
.stamps { display: flex; width: 100%; max-width: var(--ds-layout-page-wide); box-sizing: border-box; margin: 32px auto 0; padding: 24px 16px 32px; gap: 12px; overflow-x: auto; scrollbar-width: none; mask-image: linear-gradient(to right, transparent, var(--ds-color-night) 24px calc(100% - 24px), transparent) }
.stamps > li { position: relative; flex: none; width: 256px }
.stamp { position: relative; aspect-ratio: 428 / 548; width: 100%; rotate: var(--lean, 0deg); filter: drop-shadow(0 1px 1px var(--ds-color-stamp-shade)) drop-shadow(0 6px 12px var(--ds-color-stamp-shade)) }
.sheet { --bite: calc(var(--ds-stamp-pitch) * 0.3); --edge: calc(var(--ds-stamp-pitch) * 0.2); --hole: transparent calc(var(--bite) - 0.5px), var(--ds-color-night) calc(var(--bite) + 0.5px); --over: calc(100% + var(--edge) * 2); --back: calc(var(--edge) * -1); position: absolute; inset: 0; border: var(--edge) solid transparent; background-clip: border-box; background-color: var(--sheet); mask-image: radial-gradient(circle at 50% 0, var(--hole)), radial-gradient(circle at 50% 100%, var(--hole)), radial-gradient(circle at 0 50%, var(--hole)), radial-gradient(circle at 100% 50%, var(--hole)); mask-origin: padding-box; mask-clip: border-box; mask-size: var(--ds-stamp-pitch) var(--over), var(--ds-stamp-pitch) var(--over), var(--over) var(--ds-stamp-pitch), var(--over) var(--ds-stamp-pitch); mask-position: 0 var(--back), 0 var(--back), var(--back) 0, var(--back) 0; mask-repeat: round no-repeat, round no-repeat, no-repeat round, no-repeat round; mask-composite: intersect }
.blue { --sheet: var(--ds-color-stamp-blue); color: var(--ds-color-white) }
.cream { --sheet: var(--ds-color-stamp-cream); color: var(--ds-color-night) }
.ink { --sheet: var(--ds-color-stamp-ink); color: var(--ds-color-white) }
.beige { --sheet: var(--ds-color-stamp-beige); color: var(--ds-color-night) }
.stamp svg { position: absolute; inset: 56px 4px 68px; width: calc(100% - 8px); height: calc(100% - 124px) }
.stamp svg.whole { inset: 4px; height: calc(100% - 8px) }
.stamp h3 { position: absolute; inset: 24px 24px auto; ${type('heading-4', 'heading')} }
.stamp p { position: absolute; inset: auto 32px 24px 24px; font-size: var(--ds-text-ui); line-height: var(--ds-text-ui-leading); text-wrap: balance }
.pile { position: relative; aspect-ratio: 9 / 8; width: 100%; max-width: 600px }
.pile > div { position: absolute }
.pile > :nth-child(1) { top: 2%; left: 0; width: 62%; z-index: 1 }
.pile > :nth-child(2) { top: 0; right: 2%; width: 36% }
.pile > :nth-child(3) { right: 0; bottom: 0; width: 43%; z-index: 2 }
.features { display: grid; gap: 96px }
.feature { display: grid; align-items: center; gap: 48px }
.feature h2 { ${type('heading-2')} }
.feature .words > p:not(.label) { margin-top: 24px; max-width: 460px; color: var(--ds-color-fg-soft) }
.number { --cut: 9px; display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; margin-bottom: 24px; background: var(--ds-color-action-primary); color: var(--ds-color-action-primary-fg); ${CUT} }
.points { display: grid; gap: 12px; margin-top: 24px }
.points li { display: flex; align-items: center; gap: 12px }
.points li::before { content: ""; width: 8px; height: 8px; background: var(--ds-color-action-primary) }
.feature svg { display: block; width: 100%; aspect-ratio: 4 / 3 }
.grid { display: grid; gap: 16px; margin-top: 40px; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)) }
.grid:first-child { margin-top: 0 }
.panel { --cut: 16px; position: relative; isolation: isolate; display: flex; flex-direction: column; align-items: flex-start; box-sizing: border-box; padding: 24px; background: var(--ds-color-edge); ${CUT} }
.panel::before { content: ""; position: absolute; inset: 1px; z-index: -1; background: var(--ds-color-surface-raised); ${CUT} }
.panel h3 { ${type('heading-4', 'heading')} }
.panel h3 + p { margin-top: 8px; color: var(--ds-color-fg-soft) }
.panel .btn { margin-top: 24px }
.quote { max-width: 60rem }
.quote blockquote { ${type('heading-1')} }
.quote figcaption { margin-top: 32px; color: var(--ds-color-fg-soft) }
.pair { display: grid; align-items: start; gap: 64px }
details { border-bottom: 1px solid var(--ds-color-edge); padding-block: 20px }
details:first-child { border-top: 1px solid var(--ds-color-edge) }
summary { cursor: pointer; list-style: none; display: flex; justify-content: space-between; gap: 24px; font-size: var(--ds-text-heading-4); line-height: var(--ds-text-heading-4-leading) }
summary::-webkit-details-marker { display: none }
summary::after { content: ""; flex: none; box-sizing: border-box; width: 9px; height: 9px; margin: 7px 4px 0 0; border: solid currentColor; border-width: 0 1.5px 1.5px 0; rotate: 45deg }
details[open] summary::after { margin-top: 11px; rotate: 225deg }
details p { margin-top: 12px; max-width: var(--ds-layout-measure); color: var(--ds-color-fg-soft) }
.trust { flex-direction: row; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 40px; padding: 40px }
.trust h2 { ${type('heading-3', 'heading')} }
.trust h2 + p { margin-top: 12px; color: var(--ds-color-fg-soft) }
.seals { display: flex; flex-wrap: wrap; gap: 24px }
.seal { display: grid; justify-items: center; gap: 4px; text-align: center }
.seal svg { width: 96px; height: 96px; margin-bottom: 8px; color: var(--ds-color-fg-accent) }
.seal small { font-size: var(--ds-text-caption); color: var(--ds-color-fg-soft) }
form { display: grid; justify-items: start; gap: 16px; max-width: 400px; margin-top: 40px }
form label { font-size: var(--ds-text-ui) }
input { box-sizing: border-box; width: 100%; height: var(--ds-size-control-form); padding: 0 16px; border: 1px solid var(--ds-color-edge-strong); border-radius: 0; background: var(--ds-color-surface-field); color: var(--ds-color-fg); font: var(--ds-font-weight-regular) var(--ds-text-input) / 1.5 var(--ds-font-text) }
input:focus-visible { outline: 0; border-color: var(--ds-color-edge-focus); box-shadow: var(--ds-shadow-field-focus) }
.cover { position: relative; aspect-ratio: 4 / 5; box-sizing: border-box; color: var(--ds-color-white) }
.cover .art { position: absolute; inset: 4px; width: calc(100% - 8px); height: calc(100% - 8px) }
.cover .words { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: flex-start; padding: 32px }
.cover h2 { margin-top: auto; ${type('heading-1')} }
.cover .btn { margin-top: 32px }
.links { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 32px; font-size: var(--ds-text-caption); color: var(--ds-color-fg-soft) }
.links ul { display: flex; flex-wrap: wrap; gap: 8px 32px }
.lettering { display: block; box-sizing: border-box; width: 100%; max-width: var(--ds-layout-page); margin: 64px auto 0; padding-inline: var(--ds-layout-gutter); color: var(--ds-color-fg-accent) }
@media (max-width: 767px) { .bar nav { display: none } .hero { min-height: 640px } .ribbon { height: 58%; object-position: 0 100%; mask-image: linear-gradient(var(--ds-color-night) 70%, transparent) } .cover .art { opacity: 0.6 } }
@media (min-width: 768px) { .cover { aspect-ratio: 12 / 5 } .cover .words { padding: 64px } }
@media (min-width: 1024px) {
  .pair { grid-template-columns: 1fr 1fr }
  .feature { grid-template-columns: 2fr 3fr; gap: 64px }
  .feature.flip { grid-template-columns: 3fr 2fr }
  .feature.flip .words { order: 1 }
  .stamps { gap: 0; padding-inline: 40px; overflow: visible; mask-image: none }
  .stamps > li { flex: 1 1 0; width: auto; min-width: 0; margin-right: -16px }
  .stamps > li:last-child { margin-right: 0 }
}
@media (hover: hover) and (pointer: fine) { .bar nav a:hover, .links a:hover { color: var(--ds-color-fg) } .btn:hover { background: var(--ds-color-action-primary-hover) } .btn.quiet:hover { background: var(--ds-color-surface-raised) } .btn.light:hover { background: var(--ds-color-stamp-cream) } }
@media (prefers-reduced-motion: reduce) { * { transition: none !important } }`;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const lines = (s) => esc(s).replace(/\n/g, '<br>');
const split = (v) => (v ? v.split('|').map((x) => x.trim()).filter(Boolean) : []);
const to = (v) => esc(v?.trim() || '#');
const LEANS = [-2, 1.6, -1, 2.4, -1.6];
const TONES = ['blue', 'cream', 'ink', 'beige', 'blue'];
async function ribbonFile(scheme) {
    const W = 1440;
    const H = 900;
    const made = await drawRibbon({ width: W, height: H, scheme, ground: skyStops('lead', scheme), route: 'lead' });
    const sheet = createCanvas(W, H);
    const c = sheet.getContext('2d');
    for (const layer of [made.wash, made.lines])
        c.drawImage(await loadImage(Buffer.from(layer.slice(layer.indexOf(',') + 1), 'base64')), 0, 0, W, H);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><image width="${W}" height="${H}" href="data:image/webp;base64,${sheet.toBuffer('image/webp', 82).toString('base64')}"/></svg>\n`;
}
function linedLettering() {
    const raw = readFileSync(join(packageRoot, 'brand', 'logo', 'svg', 'horizontal-ink.svg'), 'utf8');
    const letters = /\sd="([^"]+)"/.exec(raw)?.[1] ?? '';
    const rows = Array.from({ length: 129 }, (_, i) => `M${(i * 2.8 + 0.7).toFixed(1)} 0V200`).join('');
    return `<svg class="lettering" viewBox="0 0 359.341 140" aria-hidden="true"><clipPath id="lettering"><path d="${letters}"/></clipPath><path clip-path="url(#lettering)" d="${rows}" fill="none" stroke="currentColor" stroke-width="0.35"/></svg>`;
}
let made = 0;
async function art(name, w, h, paper, look = '') {
    return `<svg${look ? ` class="${look}"` : ''} viewBox="0 0 ${w} ${h}" aria-hidden="true">${await drawingSvg(name, [0, 0, w, h], { ink: 'currentColor', paper, id: `art-${++made}` })}</svg>`;
}
async function stamp(i, tone, lean, drawing) {
    const object = OBJECTS.includes(drawing);
    return `<article class="stamp ${tone}" style="--lean: ${lean}deg"><span class="sheet"></span>${await art(drawing, 420, object ? 424 : 540, 'var(--sheet)', object ? '' : 'whole')}<h3>${esc(i.title)}</h3>${i.text ? `<p>${esc(i.text)}</p>` : ''}</article>`;
}
export async function plainPage(o, artOf) {
    made = 0;
    const files = {};
    const parts = [];
    const lettering = (h) => `<svg width="${Math.round(h * 1.797)}" height="${h}" viewBox="0 0 ${Math.round(h * 1.797)} ${h}" role="img" aria-label="${esc(brand().name)}">${logoSvg('horizontal', 'white', [0, 0, Math.round(h * 1.797), h], 'left').replace(/fill="#[0-9a-f]{3,6}"/gi, 'fill="currentColor"')}</svg>`;
    for (const [n, s] of o.sections.entries()) {
        const c = s.copy ?? {};
        const items = s.items ?? [];
        const btn = (label, href, look = '') => (label ? `<a class="btn${look ? ` ${look}` : ''}" href="${to(href)}">${esc(label)}</a>` : '');
        const row = (...look) => (c.primary || c.secondary ? `<div class="row">${btn(c.primary, c['primary-href'], look[0])}${btn(c.secondary, c['secondary-href'], look[1] ?? 'quiet')}</div>` : '');
        const head = () => (c.title ? `<div class="lead-in">${c.label ? `<p class="label">${esc(c.label)}</p>` : ''}<h2>${lines(c.title)}</h2>${c.text ? `<p class="text">${esc(c.text)}</p>` : ''}</div>` : '');
        const section = (inner, look = '') => parts.push(`<section class="section${look ? ` ${look}` : ''}">\n${inner}\n</section>`);
        const wrap = (inner) => `<div class="wrap">${inner}</div>`;
        const header = (x) => `<header class="wrap bar"><a class="brand" href="/">${lettering(28)}</a><nav aria-label="Main">${(x.items ?? []).map((l) => `<a href="${to(l.href)}">${esc(l.label ?? '')}</a>`).join('')}</nav><div class="row">${btn(x.copy?.secondary, x.copy?.['secondary-href'], 'quiet')}${btn(x.copy?.primary, x.copy?.['primary-href'])}</div></header>`;
        switch (s.type) {
            case 'header':
                if (o.sections[n + 1]?.type !== 'hero')
                    parts.push(header(s));
                break;
            case 'hero': {
                files['ribbon-dark.svg'] ??= await ribbonFile('dark');
                files['ribbon-light.svg'] ??= await ribbonFile('light');
                const before = o.sections[n - 1];
                parts.push(`<section class="hero">\n<img class="ribbon by-day" src="ribbon-light.svg" alt=""><img class="ribbon by-night" src="ribbon-dark.svg" alt="">\n${before?.type === 'header' ? header(before) : ''}\n<div class="wrap words"><h1>${lines(c.title)}</h1>${c.text ? `<p class="text">${esc(c.text)}</p>` : ''}${row()}</div>\n</section>`);
                break;
            }
            case 'stamps': {
                const all = await Promise.all(items.map((i, k) => stamp(i, TONES[k % 5], LEANS[k % 5], artOf(i.art, k, OBJECTS))));
                section(`${wrap(head())}\n<ul class="stamps" role="list">\n${all.map((x) => `<li>${x}</li>`).join('\n')}\n</ul>`, 'dusk');
                break;
            }
            case 'features': {
                const all = await Promise.all(items.map(async (i, k) => `<div class="feature${k % 2 ? ' flip' : ''}"><div class="words"><span class="number">${k + 1}</span>${i.label ? `<p class="label">${esc(i.label)}</p>` : ''}<h2>${lines(i.title)}</h2>${i.text ? `<p>${esc(i.text)}</p>` : ''}${i.points ? `<ul class="points" role="list">${split(i.points).map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}</div>${await art(artOf(i.art, k, OBJECTS), 640, 480, 'var(--ds-color-surface)')}</div>`));
                section(wrap(`<div class="features">\n${all.join('\n')}\n</div>`));
                break;
            }
            case 'cards':
            case 'pricing':
                section(wrap(`${head()}<div class="grid">${items.map((i) => `<article class="panel"><h3>${esc(i.title)}</h3>${i.text ?? i.price ? `<p>${esc((i.text ?? i.price))}</p>` : ''}${i.features ? `<ul class="points" role="list">${split(i.features).map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}${btn(i.cta, i.href)}</article>`).join('')}</div>`));
                break;
            case 'quote':
                section(wrap(`<figure class="quote"><blockquote>${lines(c.quote)}</blockquote><figcaption>${esc([c.name, c.role].filter(Boolean).join(', '))}</figcaption></figure>`));
                break;
            case 'faq':
                section(wrap(`<div class="pair">${head() || '<div></div>'}<div>${items.map((i) => `<details name="questions-${n}"><summary>${esc(i.question)}</summary><p>${esc(i.answer)}</p></details>`).join('')}</div></div>`));
                break;
            case 'trust': {
                const seals = await Promise.all(items.map(async (i, k) => `<div class="seal">${await art(['swirl', 'net', 'rays'][k % 3], 96, 96, 'none')}<span>${esc(i.title)}</span>${i.note ? `<small>${esc(i.note)}</small>` : ''}</div>`));
                section(wrap(`<div class="panel trust"><div><h2>${lines(c.title)}</h2>${c.text ? `<p>${esc(c.text)}</p>` : ''}${btn(c.primary, c['primary-href'], 'quiet')}</div>${seals.length ? `<div class="seals">${seals.join('')}</div>` : ''}</div>`));
                break;
            }
            case 'signup': {
                const pile = await Promise.all(items.slice(0, 3).map(async (i, k) => `<div>${await stamp(i, ['blue', 'cream', 'ink'][k], [-2, 3, 2][k], artOf(i.art, k, ['voice', 'peak', 'field']))}</div>`));
                section(wrap(`<div class="pair"><div>${head()}<form><label for="email-${n}">Work email</label><input id="email-${n}" name="email" type="email" autocomplete="email" placeholder="you@company.com" required><button class="btn">${esc(c.action ?? 'Request early access')}</button></form></div>${pile.length ? `<div class="pile">${pile.join('')}</div>` : ''}</div>`));
                break;
            }
            case 'cta':
                section(wrap(`<div class="cover ink"><span class="sheet"></span>${(await art('curl', 1200, 500, 'none', 'art')).replace('<svg', '<svg preserveAspectRatio="xMaxYMid slice"')}<div class="words">${lettering(36)}<h2>${lines(c.title)}</h2>${btn(c.primary, c['primary-href'], 'light')}</div></div>`), 'close');
                break;
            case 'footer':
                parts.push(`<footer class="foot"><div class="wrap links">${c.legal ? `<p>${esc(c.legal)}</p>` : ''}<ul role="list">${items.map((l) => `<li><a href="${to(l.href)}">${esc(l.label ?? '')}</a></li>`).join('')}</ul></div>${linedLettering()}</footer>`);
                break;
        }
    }
    return { 'page.html': `<!doctype html>\n<html lang="en" data-theme="dark">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>${esc(o.title ?? brand().name)}</title>\n  <link rel="stylesheet" href="${brand().assetBase}/brand.css">\n  <style>\n${CSS}\n  </style>\n</head>\n<body>\n<main>\n${parts.join('\n')}\n</main>\n</body>\n</html>\n`, ...files };
}
