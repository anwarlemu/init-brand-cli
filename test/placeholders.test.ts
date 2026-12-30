import { join } from 'node:path';
import { createElement, type ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

const root = join(__dirname, '..');
const MARK = 'data-ds-placeholder';

type C = ComponentType<Record<string, unknown>>;
const load = async (path: string, name: string) => ((await import(/* @vite-ignore */ join(root, 'registry/react/components', `${path}.tsx`))) as Record<string, C>)[name]!;
const html = (P: C, props: Record<string, unknown> = {}) => renderToStaticMarkup(createElement(P, props));

describe('placeholders (React)', () => {
	it('the pages are whole: no empty picture is left to fill', async () => {
		for (const name of ['HomePage', 'ChatPage', 'TicketsPage']) expect(html(await load(`pages/${name}`, name)), name).not.toContain(MARK);
	});

	it('the home page draws its ribbon, stamps and app window itself', async () => {
		const page = html(await load('pages/HomePage', 'HomePage'));
		for (const part of ['ribbon', 'stamp-row', 'stamp', 'thread-art', 'app-window']) expect(page, part).toContain(`data-ds="${part}"`);
		expect(page).not.toMatch(/<img/);
	});
});
