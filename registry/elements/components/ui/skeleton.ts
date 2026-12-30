import { html, nothing, type PropertyValues } from 'lit'
import { styleMap } from 'lit/directives/style-map.js'
import { imageFit, type ImageFit } from '@/lib/image'
import { DsElement, define } from '@/elements/lib/element'
import styles from 'virtual:tw'

/** @summary A placeholder block in the shape of what is loading. */
export class Skeleton extends DsElement {
	static styles = [DsElement.styles, styles]
	static properties = { circle: { type: Boolean, reflect: true }, src: { reflect: true }, alt: {}, fit: {}, position: {} }

	/** A circle (an avatar or a logo) in place of the square. */
	circle = false
	/** The picture that arrived. */
	src?: string
	/** What it shows. */
	alt = ''
	/** How it fills the block (object-fit); cover by default. */
	fit?: ImageFit
	/** Where it is anchored (object-position). */
	position?: string

	protected updated(changed: PropertyValues) {
		super.updated(changed)
		if (this.src) this.removeAttribute('aria-hidden')
		else this.setAttribute('aria-hidden', 'true')
		this.toggleAttribute('data-ds-placeholder', !this.src)
	}

	render() {
		return this.src ? html`<img src=${this.src} alt=${this.alt} decoding="async" class="block size-full object-cover" style=${styleMap(imageFit(this) ?? {})}>` : nothing
	}
}

define('skeleton', Skeleton)
