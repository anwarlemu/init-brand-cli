import { html, nothing, svg } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { STATUS, type Status } from '@/lib/status'
import styles from 'virtual:tw'

/**
 * @summary A state as a small sign and a word.
 */
export class StatusBadge extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="status-badge"]'))
	static properties = { status: { reflect: true }, label: {} }
	/** open, progress, waiting, done, failed or off. */
	status: Status = 'open'
	/** The word, when it is not the status's own. */
	label?: string

	render() {
		const s = STATUS[this.status] ?? STATUS.open
		return html`<span data-ds="status-badge" class="inline-flex items-center gap-1.5 align-middle type-ui whitespace-nowrap text-fg-soft"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true" class=${`shrink-0 ${s.tone}`}>${s.ring ? svg`<path d=${s.ring} stroke="currentColor" stroke-width="1.5"></path>` : nothing}${s.fill ? svg`<path d=${s.fill} fill="currentColor"></path>` : nothing}${s.cut ? svg`<path d=${s.cut} stroke-width="1.5" class="stroke-surface-raised"></path>` : nothing}</svg>${this.label ?? s.word}</span>`
	}
}

define('status-badge', StatusBadge)
