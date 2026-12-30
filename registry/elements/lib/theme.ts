import type { ReactiveController, ReactiveControllerHost } from 'lit'

export class ThemeController implements ReactiveController {
	value: string | undefined
	#seen?: MutationObserver
	constructor(private host: ReactiveControllerHost & HTMLElement) {
		host.addController(this)
	}
	#read = () => {
		let node: Element | null = this.host
		while (node && !node.closest('[data-theme]')) node = (node.getRootNode() as ShadowRoot).host ?? null
		const next = node?.closest('[data-theme]')?.getAttribute('data-theme') ?? undefined
		if (next === this.value) return
		this.value = next
		this.host.requestUpdate()
	}
	hostConnected() {
		this.#seen = new MutationObserver(this.#read)
		this.#seen.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'], subtree: true })
		this.#read()
	}
	hostDisconnected() {
		this.#seen?.disconnect()
	}
}
