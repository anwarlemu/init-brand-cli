import type { ReactiveController, ReactiveControllerHost } from 'lit'

export class MountController implements ReactiveController {
	#stop?: () => void
	#key?: string
	constructor(private host: ReactiveControllerHost & HTMLElement, private key: () => string, private mount: () => (() => void) | undefined) {
		host.addController(this)
	}
	hostConnected() {
		this.#key = undefined
		this.host.requestUpdate()
	}
	hostUpdated() {
		const key = this.key()
		if (key === this.#key) return
		this.#key = key
		this.#stop?.()
		this.#stop = this.host.isConnected ? this.mount() : undefined
	}
	hostDisconnected() {
		this.#stop?.()
		this.#stop = undefined
	}
}
