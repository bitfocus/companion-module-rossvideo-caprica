import { MAX_BANK, MAX_CC } from './caprica.js'

export function getActions(instance) {
	return {
		cc: {
			name: 'Fire Custom Control',
			options: [
				{ type: 'number', id: 'bank', label: 'Bank', default: 1, min: 1, max: MAX_BANK },
				{ type: 'number', id: 'cc', label: 'CC', default: 1, min: 1, max: MAX_CC },
			],
			callback: ({ options }) => instance.device?.fireCustomControl(options.bank, options.cc),
		},
	}
}
