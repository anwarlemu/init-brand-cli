import { html } from 'lit'
import { DsElement, define } from '@/elements/lib/element'
import { MountController } from '@/elements/lib/mount'
import { mountRibbon, type RibbonPoint, type RibbonRoute } from '@/lib/ribbon'
import styles from 'virtual:tw'

const yes = { converter: { fromAttribute: (v: string | null) => v !== 'false' } }

/**
 * @summary The band of colored threads behind a page's first screen or along the whole page.
 */
export class Ribbon extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly band = new MountController(this, () => JSON.stringify([this.route, this.points, this.day, this.grain, this.interactive, this.still, this.threads, this.scale]), () => {
		const host = this.renderRoot.querySelector<HTMLElement>('div')
		return host ? mountRibbon(host, { route: this.points?.length ? this.points : this.route, day: this.day, grain: this.grain, interactive: this.interactive, still: this.still, threads: this.threads, scale: this.scale }) : undefined
	})
	static properties = { route: {}, points: { type: Array }, day: { type: Boolean }, grain: yes, interactive: yes, still: { type: Boolean }, threads: { type: Number }, scale: { type: Number } }
	/** Where the band runs: lead (a page's first screen), side, cross, rise, close or page (it follows the sections marked data-ribbon). */
	route: RibbonRoute | 'page' = 'lead'
	/** Your own points in place of a route: [{ x, y, w }], as shares of the box. */
	points?: RibbonPoint[]
	/** The softer colors of the day sections. */
	day = false
	/** The grain over the color. */
	grain = true
	/** Light runs along the threads from the pointer. */
	interactive = true
	/** Hold still. */
	still = false
	/** How many threads. */
	threads?: number
	/** The band's width against its default. */
	scale = 1

	render() {
		return html`<div aria-hidden="true" class="absolute inset-0"></div>`
	}
}

define('ribbon', Ribbon)
