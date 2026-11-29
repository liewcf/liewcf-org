import { defineConfig } from '@playwright/test';

export default defineConfig({
	testDir: './tests/e2e',
	workers: 2,
	use: {
		baseURL: 'http://127.0.0.1:4332',
		browserName: 'chromium',
		channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL,
		launchOptions: { chromiumSandbox: true },
		trace: 'on-first-retry',
	},
	webServer: {
		command: './node_modules/.bin/astro preview --host 127.0.0.1 --port 4332',
		url: 'http://127.0.0.1:4332',
		reuseExistingServer: false,
		stdout: 'pipe',
		stderr: 'pipe',
	},
});
