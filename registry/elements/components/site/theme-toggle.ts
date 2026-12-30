import { html, svg } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { ThemeController } from '@/elements/lib/theme'
import { flipTheme, THEME_BUTTON, THEME_FACE, THEME_MOON, THEME_SUN, watchTheme } from '@/lib/theme-mode'
import styles from 'virtual:tw'

/**
 * @summary The button that switches the site between light and dark.
 */
export class ThemeToggle extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="theme-toggle"]'))
	protected readonly theme = new ThemeController(this)
	#stop?: () => void

	connectedCallback() {
		super.connectedCallback()
		this.#stop = watchTheme(() => {})
	}
	disconnectedCallback() {
		super.disconnectedCallback()
		this.#stop?.()
	}

	render() {
		const dark = this.theme.value === 'dark'
		return html`<button data-ds="theme-toggle" type="button" aria-label=${`Switch to ${dark ? 'light' : 'dark'} mode`} class=${THEME_BUTTON} @click=${(event: MouseEvent) => flipTheme(event.detail > 0)}><span class=${THEME_FACE}><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svg`<path d=${dark ? THEME_SUN : THEME_MOON}></path>`}</svg></span></button>`
	}
}

define('theme-toggle', ThemeToggle)
