import assert from 'node:assert/strict'
import { test } from 'node:test'
import { UpgradeScripts } from '../src/upgrades.js'

const upgrade = (config) =>
	UpgradeScripts[0]({ currentConfig: {} }, { config, actions: [], feedbacks: [] }).updatedConfig

test('the port becomes a number', () => {
	assert.deepEqual(upgrade({ host: '10.0.0.1', port: '7790' }), { host: '10.0.0.1', port: 7790 })
	assert.equal(upgrade({ host: '10.0.0.1', port: '' }).port, 7788)
	assert.equal(upgrade({ host: '10.0.0.1', port: 7790 }), null)
	assert.equal(upgrade(null), null)
})
