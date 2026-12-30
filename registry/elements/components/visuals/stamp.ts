import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import type { ThreadArtKind } from '@/lib/thread-art'
import type { ThreadPart } from '@/lib/threads'
import '@/elements/components/visuals/thread-art'
import styles from 'virtual:tw'

export type StampTone = 'blue' | 'cream' | 'ink' | 'beige'

const TONES: Record<StampTone, { sheet: string; paper: string; ink: string }> = {
	blue: { sheet: 'bg-stamp-blue', paper: 'paper-stamp-blue', ink: 'text-(--ds-color-white)' },
	cream: { sheet: 'bg-stamp-cream', paper: 'paper-stamp-cream', ink: 'text-(--ds-color-night)' },
	ink: { sheet: 'bg-stamp-ink', paper: 'paper-stamp-ink', ink: 'text-(--ds-color-white)' },
	beige: { sheet: 'bg-stamp-beige', paper: 'paper-stamp-beige', ink: 'text-(--ds-color-night)' },
}
const OBJECTS = ['lock', 'key', 'laptop', 'licenses', 'servers']

/**
 * @summary A perforated stamp: a title, a drawing in fine lines and a short sentence.
 */
export class Stamp extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="stamp"]'))
	static properties = { heading: {}, text: {}, art: {}, parts: { type: Array }, tone: { reflect: true }, lean: { type: Number }, still: { type: Boolean } }
	/** One or two words at the top (React's `title`). */
	heading = ''
	/** A short sentence at the bottom. */
	text?: string
	/** The drawing: an object or a wave. */
	art: ThreadArtKind = 'lock'
	/** Your own object in place of `art`. */
	parts?: ThreadPart[]
	/** blue, cream, ink or beige. */
	tone: StampTone = 'blue'
	/** How far it leans, in degrees. It straightens under the pointer. */
	lean = 0
	/** Hold the drawing still. */
	still = false

	render() {
		const t = TONES[this.tone] ?? TONES.blue
		const object = !!this.parts?.length || OBJECTS.includes(this.art)
		return html`<article data-ds="stamp" data-thread-area="" class=${`ds-stamp relative aspect-[428/548] w-full ${t.ink}`} style=${`--lean: ${this.lean}deg`}>
			<div class="ds-stamp-card absolute inset-0">
				<span class="ds-stamp-sheet absolute inset-0" aria-hidden="true"><span class=${`absolute inset-0 stamp-edge ${t.sheet}`}></span></span>
				<div class=${`absolute overflow-hidden ${object ? 'inset-x-1 top-14 bottom-17' : 'inset-1'}`}><init-thread-art art=${this.art} .parts=${this.parts} ?still=${this.still} class=${t.paper}></init-thread-art></div>
				<h3 class="absolute inset-x-6 top-6 type-heading-4">${this.heading}</h3>
				${this.text ? html`<p class="absolute right-8 bottom-6 left-6 type-ui text-balance">${this.text}</p>` : nothing}
			</div>
		</article>`
	}
}

define('stamp', Stamp)
