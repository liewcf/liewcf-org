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

test('local images, icons, fonts, social cards and media use the published file hashes', async ({ page }) => {
	const versions = new Map<string, string>();
	async function check(value: string, file: string) {
		const url = new URL(value, 'https://liewcf.org/' + file);
		if (url.origin !== 'https://liewcf.org') return;
		if (!versions.has(url.pathname)) {
			const bytes = await readFile('dist' + url.pathname);
			versions.set(url.pathname, createHash('sha256').update(bytes).digest('hex').slice(0, 16));
		}
		expect(url.searchParams.getAll('v'), file + ' links to ' + value).toEqual([versions.get(url.pathname)]);
	}
	for (const file of await readdir('dist', { recursive: true })) {
		if (!file.endsWith('.html')) continue;
		const urls = await page.evaluate(source => {
			const doc = new DOMParser().parseFromString(source, 'text/html');
			const values = [...doc.querySelectorAll('img,video,audio,source,track,link[rel~="icon"],link[rel="apple-touch-icon"],link[rel="preload"],meta[property="og:image"],meta[name="twitter:image"]')]
				.flatMap(tag => ['src', 'poster', 'href', 'content'].map(attr => tag.getAttribute(attr)));
			for (const el of doc.querySelectorAll('[srcset],[imagesrcset]')) {
				const set = el.getAttribute('srcset') ?? el.getAttribute('imagesrcset')!;
				for (const candidate of set.split(/,\s+/)) values.push(candidate.trim().split(/\s+/)[0]);
			}
			return values.filter((v): v is string => !!v);
		}, await readFile('dist/' + file, 'utf8'));
		for (const url of urls) await check(url, file);
	}
	const css = await readFile('dist/styles.css', 'utf8');
	for (const match of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
		await check(match[1], 'styles.css');
	}
	for (const path of ['/assets/fonts/outfit-latin.woff2', '/assets/grain.svg', '/assets/og-image.jpg', '/assets/apple-touch-icon.png', '/assets/favicon.svg',
		'/assets/liewcf-profile.jpg', '/uploads/imagezoom/timetable.jpg', '/uploads/imagezoom/image-zoom-en.vtt']) {
		expect(versions.has(path), path).toBe(true);
	}
});
