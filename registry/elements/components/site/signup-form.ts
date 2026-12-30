import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import '@/elements/components/ui/button'
import '@/elements/components/ui/input'
import styles from 'virtual:tw'

/**
 * @summary One email field and a button.
 * @fires signup - With { email, waitUntil(promise) } in detail. A rejected promise shows its message.
 */
export class SignupForm extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="signup-form"]'))
	static properties = { label: {}, placeholder: {}, action: {}, done: {}, error: { state: true }, state: { state: true } }
	/** The field's label. */
	label = 'Work email'
	placeholder = 'you@company.com'
	/** The button's words. */
	action = 'Request early access'
	/** The line that takes the form's place once it is sent. */
	done = 'Thanks. We will write to you soon.'
	private error = ''
	private state: 'idle' | 'busy' | 'done' = 'idle'
	private email = ''

	private async send(event: Event) {
		event.preventDefault()
		const email = this.email.trim()
		if (!/^\S+@\S+\.\S+$/.test(email)) { this.error = 'Enter a work email, like you@company.com.'; return }
		this.error = ''
		this.state = 'busy'
		const waits: Promise<unknown>[] = []
		this.dispatchEvent(new CustomEvent('signup', { bubbles: true, composed: true, detail: { email, waitUntil: (p: Promise<unknown>) => waits.push(p) } }))
		try {
			await Promise.all(waits)
			this.state = 'done'
		} catch (e) {
			this.state = 'idle'
			this.error = e instanceof Error ? e.message : 'That did not go through. Try again.'
		}
	}

	render() {
		if (this.state === 'done') return html`<p data-ds="signup-form" role="status" class="type-body text-fg">${this.done}</p>`
		return html`<form data-ds="signup-form" novalidate @submit=${(e: Event) => void this.send(e)} class="flex w-full max-w-100 flex-col items-start gap-6">
			<div class="flex w-full flex-col gap-2">
				<label for="email" class="type-caption-strong text-fg" @click=${() => this.renderRoot.querySelector<HTMLElement>('#email')?.focus()}>${this.label}</label>
				<init-input id="email" name="email" type="email" size="lg" autocomplete="email" placeholder=${this.placeholder} aria-label=${this.label} ?invalid=${!!this.error} @input=${(e: Event) => { this.email = (e.target as HTMLInputElement).value; if (this.error) this.error = '' }}></init-input>
				${this.error ? html`<p role="alert" class="type-caption text-fg-danger">${this.error}</p>` : nothing}
			</div>
			<init-button type="submit" ?disabled=${this.state === 'busy'}>${this.action}</init-button>
		</form>`
	}
}

define('signup-form', SignupForm)
