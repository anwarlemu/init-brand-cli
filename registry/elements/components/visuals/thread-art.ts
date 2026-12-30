import { html } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { MountController } from '@/elements/lib/mount'
import { mountThreadArt, type ThreadArtKind } from '@/lib/thread-art'
import type { ThreadPart } from '@/lib/threads'
import styles from 'virtual:tw'

/**
 * @summary An object or a wave drawn in fine lines, turning slowly.
 */
export class ThreadArt extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('canvas'))
	protected readonly drawing = new MountController(this, () => JSON.stringify([this.art, this.parts, this.turn, this.still]), () => {
		const canvas = this.renderRoot.querySelector('canvas')
		return canvas ? mountThreadArt(canvas, { art: this.parts?.length ? this.parts : this.art, turn: this.turn, still: this.still }) : undefined
	})
	static properties = { art: {}, parts: { type: Array }, turn: { type: Number }, still: { type: Boolean } }
	/** lock, key, laptop, licenses or servers (objects); voice, field or peak (waves); or curl (the closing stamp's threads). */
	art: ThreadArtKind = 'lock'
	/** Your own object in place of `art`: [{ slab }, { ring }, { bar }, { line }]. */
	parts?: ThreadPart[]
	/** Turn the object by this many radians from its usual side. */
	turn = 0
	/** Hold still. */
	still = false

	render() {
		return html`<canvas data-ds="thread-art" aria-hidden="true" style="--paper: inherit" class="pointer-events-none block size-full"></canvas>`
	}
}

define('thread-art', ThreadArt)
