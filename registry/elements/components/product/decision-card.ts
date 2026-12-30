import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import type { Status } from '@/lib/status'
import '@/elements/components/ui/button'
import '@/elements/components/product/status-badge'
import styles from 'virtual:tw'

/**
 * @summary A change that waits for someone to approve or deny it.
 * @slot - What the change affects: rows, a table, a line of text.
 * @fires approve - When the first button is pressed.
 * @fires deny - When the second button is pressed.
 */
export class DecisionCard extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="decision-card"]'))
	static properties = { heading: {}, status: {}, statusLabel: { attribute: 'status-label' }, approve: {}, deny: {} }
	/** What will change (React's `title`). */
	heading = ''
	/** waiting (until someone decides), done or failed. */
	status: Status = 'waiting'
	/** The status's word, when it is not its own. */
	statusLabel?: string
	/** The words of the two buttons. */
	approve = 'Apply'
	deny = 'Deny'

	private tell(name: string) {
		this.dispatchEvent(new CustomEvent(name, { bubbles: true, composed: true }))
	}

	render() {
		const open = this.status === 'waiting'
		return html`<section data-ds="decision-card" class=${`relative plate-container flex w-full flex-col gap-4 p-4 text-fg ${open ? 'rim-edge-caution' : 'rim-edge-strong'}`}>
			<header class="flex flex-wrap items-center justify-between gap-2 pr-4"><h3 class="type-heading-4">${this.heading}</h3><init-status-badge status=${this.status} .label=${this.statusLabel ?? (open ? 'Waiting on you' : undefined)}></init-status-badge></header>
			<slot></slot>
			${open ? html`<footer class="flex justify-end gap-2"><init-button size="sm" variant="secondary" @click=${() => this.tell('deny')}>${this.deny}</init-button><init-button size="sm" @click=${() => this.tell('approve')}>${this.approve}</init-button></footer>` : nothing}
		</section>`
	}
}

define('decision-card', DecisionCard)
