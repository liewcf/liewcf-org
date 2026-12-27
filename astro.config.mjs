import { defineConfig } from 'astro/config';
import { versionAssets } from './src/lib/version-assets.mjs';

const site = new URL('https://liewcf.org');

export default defineConfig({
	site: site.href,
	integrations: [{
		name: 'version-local-assets',
		hooks: {
			'astro:build:done': ({ dir }) => versionAssets(dir, site),
		},
	}],
	output: 'static',
	server: {
		host: true,
		port: 4321,
	},
});
