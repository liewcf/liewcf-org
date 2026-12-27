import { expect, test } from '@playwright/test';
import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';

test('every local stylesheet and script URL identifies the exact published bytes', async ({ page }) => {
	const files = await readdir('dist', { recursive: true });
	const seen = new Set<string>();
	for (const file of files.filter(name => name.endsWith('.html'))) {
		const html = await readFile('dist/' + file, 'utf8');
		const urls = await page.evaluate(source => {
			const doc = new DOMParser().parseFromString(source, 'text/html');
			return [...doc.querySelectorAll('link[rel="stylesheet"],script[src]')]
				.map(tag => tag.getAttribute('href') ?? tag.getAttribute('src')!);
		}, html);
		for (const url of urls) {
			const asset = new URL(url, 'https://liewcf.org/' + file);
			if (asset.origin !== 'https://liewcf.org') continue;
			const bytes = await readFile('dist' + asset.pathname);
			const version = createHash('sha256').update(bytes).digest('hex').slice(0, 16);
			expect(asset.searchParams.get('v'), file + ' links to ' + url).toBe(version);
			seen.add(asset.pathname);
		}
	}
	for (const path of ['/styles.css', '/contact.js', '/demo-player.js', '/demos/first-light/player.css']) {
		expect(seen.has(path), path).toBe(true);
	}
});
