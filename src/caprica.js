import { InstanceStatus, TCPHelper } from '@companion-module/base'

export const MAX_BANK = 48
export const MAX_CC = 48

/** Caprica only understands a small part of RossTalk, and doesn't answer */
export class Caprica {
	#tcp
	#events

	/**
	 * @param {{ host: string, port: number }} options
	 * @param {{ onStatus: Function, onLog: Function }} events
	 */
	constructor({ host, port }, events) {
		this.#events = events
		if (!host) {
			events.onStatus(InstanceStatus.BadConfig, 'Enter the address of the Caprica server')
			return
		}
		events.onStatus(InstanceStatus.Connecting)
		this.#tcp = new TCPHelper(host, port)
		this.#tcp.on('status_change', (status, message) => events.onStatus(status, message))
		this.#tcp.on('error', (err) => events.onStatus(InstanceStatus.ConnectionFailure, err.message))
	}

	destroy() {
		this.#tcp?.destroy()
	}

	fireCustomControl(bank, cc) {
		if (!this.#tcp?.isConnected) {
			this.#events.onLog('warn', 'Not connected, so the custom control was not fired')
			return
		}
		this.#tcp
			.sendAsync(`CC ${bank}${String(cc).padStart(2, '0')}\r\n`)
			.catch((err) => this.#events.onLog('warn', `Command failed: ${err.message}`))
	}
}
