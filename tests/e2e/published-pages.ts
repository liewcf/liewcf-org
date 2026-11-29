import { expect, type Page, type APIRequestContext } from '@playwright/test';

export async function checkPublishedPages(page: Page, request: APIRequestContext, pages: ReadonlyArray<readonly string[]>) {
	const idsByPath = new Map<string, Set<string>>();
	const destinations = new Map<string, Set<string>>();
	const seen = new Map<string, Set<string>>();
	for (const [path, title] of pages) {
		const url = new URL(path, 'https://liewcf.org');
		const response = await request.get(path);
		expect(response.status(), path).toBe(200);
		const html = await response.text();
		const data = await page.evaluate((html) => {
			const doc = new DOMParser().parseFromString(html, 'text/html');
			const nav = doc.querySelector('nav[aria-label="Primary navigation"]');
			const meta = (key: string) => doc.querySelector<HTMLMetaElement>(`meta[name="${key}"],meta[property="${key}"]`)?.content ?? '';
			return {
				mainCount: doc.querySelectorAll('main').length,
				title: doc.title,
				canonical: doc.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? '',
				meta: Object.fromEntries(['description', 'og:title', 'og:description', 'og:url', 'twitter:title', 'twitter:description']
					.map((key) => [key, meta(key)])),
				structured: doc.querySelectorAll('script[type="application/ld+json"]').length,
				nav: Array.from(nav?.querySelectorAll('a') ?? [], (el) => [el.textContent, el.getAttribute('href')]),
				current: Array.from(nav?.querySelectorAll('[aria-current]') ?? [], (el) => [el.getAttribute('href'), el.getAttribute('aria-current')]),
				ids: Array.from(doc.querySelectorAll('[id]'), (el) => el.id),
				references: Array.from(doc.querySelectorAll('[aria-labelledby],[aria-describedby]')).flatMap((el) =>
					['aria-labelledby', 'aria-describedby'].flatMap((key) => (el.getAttribute(key) ?? '').split(/\s+/).filter(Boolean))),
				links: Array.from(doc.querySelectorAll('a[href],link[href],img[src],script[src],source[src]'), (el) =>
					el.getAttribute('href') ?? el.getAttribute('src')!),
			};
		}, html);
		expect(data.title, path).toBe(title);
		expect(data.mainCount, path).toBe(1);
		expect(data.canonical, path).toBe(url.href);
		expect(data.meta['og:url'], path).toBe(url.href);
		expect(data.structured, path).toBe(path === '/' ? 1 : 0);
		expect(data.nav, path).toEqual([['Home', '/'], ['About', '/about/'], ['Projects', '/projects/'], ['Updates', '/updates/'], ['Contact', '/contact/']]);
		const section = path.match(/^\/(projects|updates)\//)?.[0] ?? path;
		expect(data.current, path).toEqual([[section, section === path ? 'page' : 'location']]);
		for (const [key, value] of Object.entries({ ...data.meta, title: data.title, canonical: data.canonical })) {
			expect(value, `${path} has empty ${key}`).toBeTruthy();
			const values = seen.get(key) ?? new Set();
			expect(values.has(value), `${path} repeats ${key}: ${value}`).toBe(false);
			seen.set(key, values.add(value));
		}
		const ids = new Set(data.ids);
		expect(ids.size, `duplicate ID on ${path}`).toBe(data.ids.length);
		for (const ref of data.references) expect(ids.has(ref), `${path} refers to missing ID ${ref}`).toBe(true);
		idsByPath.set(path, ids);
		for (const link of data.links) {
			const target = new URL(link, url);
			if (target.origin !== url.origin) continue;
			const path = target.pathname + target.search;
			const fragments = destinations.get(path) ?? new Set();
			if (target.hash) fragments.add(decodeURIComponent(target.hash.slice(1)));
			destinations.set(path, fragments);
		}
	}
	for (const [path, fragments] of destinations) {
		if (!idsByPath.has(path)) expect((await request.get(path)).status(), path).toBe(200);
		for (const id of fragments) expect(idsByPath.get(path.split('?')[0])?.has(id), `${path}#${id}`).toBe(true);
	}
}
