import { resolve } from 'node:path'

import { defineConfig } from 'vitest/config'

export default defineConfig({
	test: {
		globals: true,
	},
	resolve: {
		alias: [
			{
				find: '@Root',
				replacement: resolve(import.meta.dirname, '.'),
			},
			{
				find: '@',
				replacement: resolve(import.meta.dirname, './src'),
			},
		],
	},
})
