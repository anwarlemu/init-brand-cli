import { html, svg } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import styles from 'virtual:tw'

/**
 * @summary A row of small bars, one a day.
 */
export class RunBars extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('svg') as unknown as HTMLElement)
	static properties = { values: { type: Array }, label: {} }
	/** One number a day, oldest first. */
	values: number[] = []
	/** What the bars count, for assistive tech. */
	label = ''

	render() {
		const values = this.values ?? [], most = Math.max(1, ...values)
		return html`<svg data-ds="run-bars" role="img" aria-label=${this.label} viewBox=${`0 0 ${values.length * 4} 16`} width=${values.length * 4} height="16" preserveAspectRatio="none" class="block shrink-0">${values.map((v, i) => { const h = v ? Math.max(3, Math.round((v / most) * 16)) : 1; return svg`<rect x=${i * 4 + 1} y=${16 - h} width="2" height=${h} class=${v ? 'fill-surface-accent' : 'fill-edge-strong'}></rect>` })}</svg>`
	}
}

define('run-bars', RunBars)
