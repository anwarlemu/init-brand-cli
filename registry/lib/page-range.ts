export function pageRange(page: number, pages: number, siblings = 1): (number | 'gap')[] {
	const out: (number | 'gap')[] = []
	const from = Math.max(2, page - siblings)
	const to = Math.min(pages - 1, page + siblings)
	out.push(1)
	if (from > 2) out.push(from === 3 ? 2 : 'gap')
	for (let p = from; p <= to; p++) out.push(p)
	if (to < pages - 1) out.push(to === pages - 2 ? pages - 1 : 'gap')
	if (pages > 1) out.push(pages)
	return out
}
