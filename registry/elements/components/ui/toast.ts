import { html, nothing } from 'lit'
import X from 'virtual:icon/x'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { icon } from '@/elements/lib/icon'
import '@/elements/components/ui/button'
import styles from 'virtual:tw'

/**
 * @summary One note: what just happened.
 * @fires action - The action button was pressed.
 * @fires dismiss - The close button was pressed.
 */
export class Toast extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="toast"]'))
	static properties = { heading: {}, description: {}, actionLabel: { attribute: 'action-label' }, dismissable: { type: Boolean } }

	/** What happened, in a few words (React's `title`). */
	heading = ''
	/** A line under the title. */
	description?: string
	/** The action button's label. */
	actionLabel?: string
	/** Shows the close button. */
	dismissable = false

	render() {
		return html`<div data-ds="toast" class="flex w-full items-start gap-3 relative plate-float rim-edge-float paper-surface-sheet p-4">
			<div class="flex min-w-0 flex-1 flex-col gap-1">
				<p class="type-ui-strong text-fg">${this.heading}</p>
				${this.description ? html`<p class="type-ui text-fg-muted">${this.description}</p>` : nothing}
			</div>
			${this.actionLabel ? html`<init-button size="sm" class="-my-1.5" @click=${() => this.emit('action')}>${this.actionLabel}</init-button>` : nothing}
			${this.dismissable ? html`<button type="button" class="rounded-control -my-1.5 -mr-1.5 inline-flex size-control-sm shrink-0 cursor-pointer items-center justify-center text-fg-muted transition-[background-color,color] duration-160 ease-standard hover:bg-action-ghost-hover hover:text-fg" aria-label="Dismiss" @click=${() => this.emit('dismiss')}>${icon(X, { size: 16, attrs: { 'aria-hidden': 'true' } })}</button>` : nothing}
		</div>`
	}
}

define('toast', Toast)
