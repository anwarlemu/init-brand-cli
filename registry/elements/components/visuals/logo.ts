import { html, svg } from 'lit'
import { ifDefined } from 'lit/directives/if-defined.js'
import { DsElement, define } from '@/elements/lib/element'
import { LOGO_PATHS, LOGO_SIZE, type LogoVariant } from '@/lib/logos'
import styles from 'virtual:tw'

export type LogoTone = 'auto' | 'color' | 'ink' | 'white' | 'text'
export type LogoLoop = 'scan' | 'typing'
const TONES: Record<LogoTone, { ground: string; bars: string; letters: string }> = {
	auto: { ground: 'fill-(--ds-color-blue)', bars: 'fill-(--ds-color-white)', letters: 'fill-fg' },
	color: { ground: 'fill-(--ds-color-blue)', bars: 'fill-(--ds-color-white)', letters: 'fill-(--ds-color-blue)' },
	ink: { ground: 'fill-(--ds-color-night)', bars: 'fill-(--ds-color-white)', letters: 'fill-(--ds-color-night)' },
	white: { ground: 'fill-(--ds-color-white)', bars: 'fill-(--ds-color-night)', letters: 'fill-(--ds-color-white)' },
	text: { ground: 'fill-current', bars: 'fill-surface', letters: 'fill-current' },
}

/**
 * @summary The logo: the n in its square, or the lettering, from the brand's paths.
 */
export class Logo extends DsElement {
	static styles = [DsElement.styles, styles]
	static properties = { variant: {}, tone: {}, height: { type: Number }, loop: {}, label: { attribute: 'aria-label' } }
	/** mark (the n in its square) or horizontal (the lettering). */
	variant: LogoVariant = 'horizontal'
	/** auto (the lettering in the text color, the mark in blue), color (blue), ink (night), white, or text (the color of the words around it). */
	tone: LogoTone = 'auto'
	/** Height in px. */
	height = 28
	/** Move the mark's three bars: scan while loading, typing while a reply is written. */
	loop?: LogoLoop
	/** The accessible name (aria-label on the element). */
	label = 'Init'

	render() {
		const size = LOGO_SIZE[this.variant] ?? LOGO_SIZE.horizontal
		const t = TONES[this.tone] ?? TONES.auto
		const width = Math.round(((this.height * size.width) / size.height) * 100) / 100
		return html`<svg data-ds="logo" data-loop=${ifDefined(this.loop)} role="img" aria-label=${this.label} viewBox="0 0 ${size.width} ${size.height}" style="height: ${this.height}px; width: ${width}px;" class=${this.variant === 'mark' ? 'block shrink-0 [clip-path:inset(0_round_var(--ds-radius-mark))]' : 'block shrink-0'}>
			${this.variant === 'mark'
				? svg`<path class=${t.ground} d=${LOGO_PATHS.ground}></path>${LOGO_PATHS.bars.map((d) => svg`<path class=${`ds-logo-bar ${t.bars}`} d=${d}></path>`)}`
				: svg`<path class=${t.letters} d=${LOGO_PATHS.letters}></path>`}
		</svg>`
	}
}

define('logo', Logo)
