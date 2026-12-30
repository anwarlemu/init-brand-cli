import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { writePage } from '../src/assets/page.js';

const OUTLINE = {
	title: 'Acme',
	sections: [
		{ type: 'header', copy: { primary: 'Book a demo' }, items: [{ label: 'Product', href: '/product' }] },
		{ type: 'hero', copy: { title: 'Your next\nIT hire <is> AI.', text: 'A line.', primary: 'Book a demo' } },
		{ type: 'stamps', copy: { title: 'Use cases' }, items: [{ title: 'Access', text: 'Lets people in.' }, { title: 'Devices' }] },
		{ type: 'features', items: [{ title: 'Runbooks', points: 'One|Two', art: 'servers' }] },
		{ type: 'faq', copy: { title: 'Questions' }, items: [{ question: 'What?', answer: 'This.' }] },
		{ type: 'cta', copy: { title: 'Start', primary: 'Go' } },
		{ type: 'footer', copy: { legal: 'Acme' }, items: [{ label: 'Terms' }] },
	],
};

describe('design page compose', () => {
	it('html: one page and its ribbon in both themes, every word kept and escaped, no scripts', async () => {
		const files = await writePage(OUTLINE, 'html');
		expect(Object.keys(files).sort()).toEqual(['page.html', 'ribbon-dark.svg', 'ribbon-light.svg']);
		const page = files['page.html']!;
		for (const words of ['Your next<br>IT hire &lt;is&gt; AI.', 'Lets people in.', 'Runbooks', 'Two', 'What?', 'This.', 'Terms']) expect(page).toContain(words);
		expect(page.match(/class="stamp /g)).toHaveLength(2);
		expect(page.match(/<header/g)).toHaveLength(1);
		expect(page).not.toContain('<script');
		expect(files['ribbon-dark.svg']).toContain('data:image/webp;base64,');
	});

	it('html: every token it reads exists, and every id is used once', async () => {
		const page = (await writePage(OUTLINE, 'html'))['page.html']!;
		const css = readFileSync(join(import.meta.dirname, '..', 'build', 'tokens.css'), 'utf8');
		const names = [...new Set([...page.matchAll(/var\((--ds-[a-z0-9-]+)/g)].map((m) => m[1]!))];
		expect(names.filter((n) => !css.includes(`${n}:`))).toEqual([]);
		const ids = [...page.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]!);
		expect(new Set(ids).size).toBe(ids.length);
	});

	it('refuses a drawing that does not exist and names the ones that do', async () => {
		await expect(writePage({ sections: [{ type: 'features', items: [{ title: 'A', art: 'boat' }] }] }, 'html')).rejects.toThrow(/lock/);
	});
});
