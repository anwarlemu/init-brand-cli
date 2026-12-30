import { html, svg, unsafeCSS, type PropertyValues } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { CAUSE_BANG, CAUSE_CSS, CAUSE_DRAWINGS, CAUSE_TICK, playCause, type CauseDrawing } from '@/lib/cause'
import { LOGO_PATHS } from '@/lib/logos'
import styles from 'virtual:tw'

const sign = (at: string) => svg`<g transform=${at}><path class="ds-cause-bang" d=${CAUSE_BANG}></path><path class="ds-cause-tick" d=${CAUSE_TICK}></path></g>`

const drawing = (d: CauseDrawing, name: string) => html`<svg class=${name} viewBox=${d.view} aria-hidden="true">
	${['ds-cause-trace', 'ds-cause-live'].map((c) => svg`<g class=${`ds-cause-threads ${c}`}>${d.threads.map((t) => svg`<path d=${t.d} pathLength="1" style=${`--far: ${t.far}`}></path>`)}<path class="ds-cause-out" d=${d.out} pathLength="1"></path></g>`)}
	${d.tickets.map((t, i) => svg`<g class=${i ? 'ds-cause-ticket' : 'ds-cause-ticket ds-cause-first'} style=${`--turn: ${t.turn}; --far: ${t.far}`}><g class="ds-cause-pop"><path class="ds-cause-tile" d=${t.tile}></path>${sign(t.at)}</g></g>`)}
	${svg`<svg x=${d.mark.x} y=${d.mark.y} width=${d.mark.size} height=${d.mark.size} viewBox="0 0 32 32"><path class="fill-(--ds-color-blue)" d=${LOGO_PATHS.ground}></path>${LOGO_PATHS.bars.map((b) => svg`<path class="fill-(--ds-color-white)" d=${b}></path>`)}</svg>`}
	${svg`<g class="ds-cause-found"><g class="ds-cause-pop"><path class="ds-cause-tile" d=${d.cause.tile}></path>${sign(d.cause.at)}</g></g>`}
</svg>`

/**
 * @summary The Root cause drawing: one ticket runs to Init, which finds the cause and settles the other 39.
 */
export class CauseFigure extends DsElement {
	static styles = [DsElement.styles, styles, unsafeCSS(CAUSE_CSS)]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="cause-figure"]'))
	static properties = { start: {}, end: {}, still: { type: Boolean } }
	/** The words over the first ticket. */
	start = 'One ticket.'
	/** The words over what was found. */
	end = 'One expired certificate.'
	/** Show the end without the animation. */
	still = false
	#stop?: () => void

	protected updated(changed: PropertyValues<this>) {
		super.updated(changed)
		if (!changed.has('still')) return
		this.#stop?.()
		const figure = this.renderRoot.querySelector<HTMLElement>('.ds-cause')
		this.#stop = this.still || !figure ? undefined : playCause(figure)
	}
	disconnectedCallback() {
		super.disconnectedCallback()
		this.#stop?.()
	}

	render() {
		return html`<div data-ds="cause-figure" role="img" aria-label=${`${this.start} ${this.end}`} class="ds-cause"><div class="ds-cause-art">
			<p class="ds-cause-word ds-cause-before">${this.start}</p>
			<div class="ds-cause-plot">${drawing(CAUSE_DRAWINGS.wide, 'ds-cause-wide')}${drawing(CAUSE_DRAWINGS.narrow, 'ds-cause-narrow')}</div>
			<p class="ds-cause-word ds-cause-after">${this.end}</p>
		</div></div>`
	}
}

define('cause-figure', CauseFigure)
