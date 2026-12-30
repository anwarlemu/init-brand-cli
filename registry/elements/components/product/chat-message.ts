import { html, nothing } from 'lit'
import { ifDefined } from 'lit/directives/if-defined.js'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import '@/elements/components/ui/avatar'
import '@/elements/components/visuals/logo'
import styles from 'virtual:tw'

/**
 * @summary One message in a chat with Init.
 * @slot - The message, and buttons or a card under it.
 */
export class ChatMessage extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="chat-message"]'))
	static properties = { from: {}, name: {}, time: {}, writing: { type: Boolean } }
	/** init or person. A person's message sits on a soft fill. */
	from: 'init' | 'person' = 'init'
	/** Who wrote it. */
	name?: string
	time?: string
	/** Init is still writing: its mark moves. */
	writing = false

	render() {
		const init = this.from === 'init'
		return html`<article data-ds="chat-message" class="flex w-full items-start gap-3 text-fg">
			${init ? html`<init-logo variant="mark" height="24" aria-label="" loop=${ifDefined(this.writing ? 'typing' : undefined)}></init-logo>` : html`<init-avatar name=${ifDefined(this.name)} size="sm"></init-avatar>`}
			<div class="flex min-w-0 flex-1 flex-col gap-1">
				<p class="flex h-6 items-center gap-2"><span class="type-ui-strong">${this.name ?? 'Init'}</span>${this.time ? html`<time class="type-caption text-fg-muted">${this.time}</time>` : nothing}</p>
				<div class=${`flex flex-col items-start gap-3 type-body text-fg ${init ? '' : 'rounded-container rounded-tl-check bg-surface-subtle px-3 py-2'}`}>${this.writing && !this.hasSlot('') ? html`<span role="status" class="text-fg-muted">Writing…</span>` : html`<slot></slot>`}</div>
			</div>
		</article>`
	}
}

define('chat-message', ChatMessage)
