import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { packageRoot } from '../lib/brand.js';
const require = createRequire(import.meta.url);
export function exampleClasses(html) {
    const out = new Set();
    for (const m of html.matchAll(/\bclass="([^"]*)"/g))
        for (const c of m[1].split(/\s+/))
            if (c)
                out.add(c);
    return [...out];
}
export async function exampleCss(html) {
    const classes = exampleClasses(html);
    if (!classes.length)
        return '';
    const { compile } = await import('tailwindcss');
    const twDir = dirname(require.resolve('tailwindcss/package.json'));
    const theme = readFileSync(join(packageRoot, 'build', 'theme.css'), 'utf8');
    const compiler = await compile(`@import "tailwindcss/theme.css" theme(inline);\n${theme}\n@tailwind utilities;\n`, {
        base: packageRoot,
        loadStylesheet: async (id) => {
            const path = id === 'tailwindcss/theme.css' || id === 'tailwindcss/theme' ? join(twDir, 'theme.css') : id;
            return { path, base: dirname(path), content: readFileSync(path, 'utf8') };
        },
    });
    let css = dropBlock(dropBlock(compiler.build(classes).replace(/^\/\*! tailwindcss[^\n]*\n/, ''), '@layer theme'), '@layer properties').replace(/@layer properties;\s*/g, '');
    const props = css.match(/@property[^{]*\{[^}]*\}/g) ?? [];
    for (const p of props)
        css = css.replace(p, '');
    css = css.trim();
    if (!css)
        return '';
    const own = `:where(${classes.map((c) => `.${cssEscape(c)}`).join(', ')})`;
    const reset = `:where(p, h1, h2, h3, h4, h5, h6, ul, ol, dl, dd, pre, figure, blockquote)${own} { margin: 0; }\n:where(ul, ol)${own} { padding: 0; list-style: none; }\n:where(button, input, select, textarea)${own} { font: inherit; color: inherit; }`;
    return `@layer ds-example {\n${reset}\n${css}\n}${props.length ? `\n${props.join('\n')}` : ''}`;
}
function dropBlock(css, head) {
    for (;;) {
        const at = css.search(new RegExp(`${head.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\{`));
        if (at < 0)
            return css;
        let depth = 0;
        let i = css.indexOf('{', at);
        for (; i < css.length; i++) {
            if (css[i] === '{')
                depth++;
            else if (css[i] === '}' && --depth === 0)
                break;
        }
        css = css.slice(0, at) + css.slice(i + 1);
    }
}
const cssEscape = (c) => c.replace(/[^a-zA-Z0-9_-]/g, (ch) => `\\${ch}`);
