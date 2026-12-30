import { html, nothing, svg } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { sealPaths, type SealKind } from '@/lib/threads'
import styles from 'virtual:tw'

/**
 * @summary A round guilloche seal with a name in the middle.
 */
export class Seal extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="seal"]'))
	static properties = { kind: {}, heading: {}, note: {}, turning: { converter: { fromAttribute: (v: string | null) => v !== 'false' } } }
	/** swirl, net or rays. */
	kind: SealKind = 'swirl'
	/** The name in the middle (React's `title`). */
	heading = ''
	/** A word or two under it. */
	note?: string
	/** Turn slowly. */
	turning = true

	render() {
		const s = sealPaths(this.kind)
		return html`<div data-ds="seal" class="relative flex size-36 shrink-0 flex-col items-center justify-center text-center text-fg-accent">
			<svg aria-hidden="true" viewBox="-1000 -1000 2000 2000" class="absolute inset-0 size-full"><g class=${this.turning ? 'ds-seal-turn' : ''} fill=${s.fill ? 'currentColor' : 'none'} stroke=${s.fill ? 'none' : 'currentColor'} stroke-width=${s.width}>${s.turns.map((a) => svg`<path d=${s.d} transform=${`rotate(${a})`}></path>`)}</g></svg>
			<strong class="relative type-label">${this.heading}</strong>
			${this.note ? html`<span class="relative type-small">${this.note}</span>` : nothing}
		</div>`
	}
}

define('seal', Seal)
