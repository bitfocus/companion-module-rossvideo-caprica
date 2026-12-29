import { InstanceBase } from '@companion-module/base'
import { getActions } from './actions.js'
import { Caprica } from './caprica.js'
import { DEFAULT_PORT, getConfigFields } from './config.js'
import { UpgradeScripts } from './upgrades.js'

export { UpgradeScripts }

export default class CapricaInstance extends InstanceBase {
	/** @type {Caprica | undefined} */
	device

	async init(config) {
		this.setActionDefinitions(getActions(this))
		await this.configUpdated(config)
	}

	async configUpdated(config) {
		await this.destroy()
		this.device = new Caprica(
			{ host: config.host, port: config.port || DEFAULT_PORT },
			{
				onStatus: (status, message) => this.updateStatus(status, message),
				onLog: (level, message) => this.log(level, message),
			},
		)
	}

	async destroy() {
		this.device?.destroy()
		this.device = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}
}
