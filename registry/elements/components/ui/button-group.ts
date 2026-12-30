import { html } from 'lit'
import { ifDefined } from 'lit/directives/if-defined.js'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import styles from 'virtual:tw'

const CHILD_RULES = `
:host([data-group]) > [data-ds] { position: relative; }
:host([data-group]) > [data-ds]:is(:hover, :focus-visible, :focus-within) { z-index: 1; }
:host([data-group~="before-x"]) > [data-ds] { --notch: 0px !important; border-start-end-radius: 0 !important; border-end-end-radius: 0 !important; margin-inline-end: -1px; }
:host([data-group~="after-x"]) > [data-ds] { border-start-start-radius: 0 !important; border-end-start-radius: 0 !important; }
:host([data-group~="after-y"]) > [data-ds] { --notch: 0px !important; border-start-start-radius: 0 !important; border-start-end-radius: 0 !important; margin-block-start: -1px; }
:host([data-group~="before-y"]) > [data-ds] { border-end-start-radius: 0 !important; border-end-end-radius: 0 !important; }
`
const childSheets = new WeakSet<ShadowRoot>()
function adoptChildRules(root: ShadowRoot) {
	if (childSheets.has(root)) return
	const sheet = new CSSStyleSheet()
	sheet.replaceSync(CHILD_RULES)
	root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet]
	childSheets.add(root)
}

/**
 * @summary Buttons that belong together, joined into one block.
 * @slot - The buttons (or a field with its button).
 */
export class ButtonGroup extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="button-group"]'))
	static properties = { label: {}, vertical: { type: Boolean } }

	/** The group's name. */
	label?: string
	/** Stacked. */
	vertical = false

	/** The box a child draws: its shadow root's root when its host lays out nothing, else the child itself. */
	private box(child: HTMLElement) {
		const root = child.shadowRoot
		if (root && getComputedStyle(child).display === 'contents') return root.querySelector<HTMLElement>('[data-ds]') ?? child
		return child
	}

	private async mark() {
		const kids = [...this.children] as HTMLElement[]
		await Promise.all(kids.filter((k) => k.localName.includes('-')).map(async (k) => {
			await customElements.whenDefined(k.localName)
			await (k as HTMLElement & { updateComplete?: Promise<unknown> }).updateComplete
		}))
		const axis = this.vertical ? 'y' : 'x'
		kids.forEach((k, i) => {
			if (k.shadowRoot && this.box(k) !== k) adoptChildRules(k.shadowRoot)
			const marks = [i > 0 ? `after-${axis}` : '', i < kids.length - 1 ? `before-${axis}` : ''].filter(Boolean)
			k.setAttribute('data-group', marks.join(' '))
		})
	}

	protected updated() {
		void this.mark()
	}

	render() {
		return html`<div data-ds="button-group" class="ds-btngroup" role="group" aria-label=${ifDefined(this.label)} ?data-vertical=${this.vertical}><slot @slotchange=${() => void this.mark()}></slot></div>`
	}
}

define('button-group', ButtonGroup)
