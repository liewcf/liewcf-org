import { expect, test, type Page } from '@playwright/test';
import { checkPublishedPages } from './published-pages';
import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { projectLiveUrl } from '../../src/lib/project-schema';

async function publishedAsset(path: string) {
	const bytes = await readFile('dist' + new URL(path, 'https://liewcf.org').pathname);
	return `${path}?v=${createHash('sha256').update(bytes).digest('hex').slice(0, 16)}`;
}

type WebMcpTool = {
	name: string;
	annotations: { readOnlyHint: boolean };
	execute: () => Promise<unknown>;
};

type WebMcpTestWindow = Window & { __webMcpTools?: WebMcpTool[] };

async function captureWebMcpTools(page: Page) {
	await page.addInitScript(() => {
		const tools: WebMcpTool[] = [];
		(window as WebMcpTestWindow).__webMcpTools = tools;
		Object.defineProperty(document, 'modelContext', {
			configurable: true,
			value: {
				async registerTool(tool: WebMcpTool) {
					tools.push(tool);
				},
			},
		});
	});
}

async function listFiles(directory: string): Promise<string[]> {
	const entries = await readdir(directory, { withFileTypes: true });
	const paths = await Promise.all(entries.map(async (entry) => {
		const path = `${directory}/${entry.name}`;

		return entry.isDirectory() ? listFiles(path) : [path];
	}));

	return paths.flat();
}

const watchLaterTitle = 'Watch Later Manager for YouTube™';
const watchLaterStoreUrl = 'https://chromewebstore.google.com/detail/jleceiefdnhnjifpebbnlgjbmhijnmpn';
const rewriteTextReleaseUrl = 'https://github.com/liewcf/rewrite-text-shortcut/releases/tag/v1.0.0';
const rewriteTextDownloadUrl = 'https://github.com/liewcf/rewrite-text-shortcut/releases/download/v1.0.0/Rewrite.Text.shortcut';
const hydrogenReviewReleaseUrl = 'https://github.com/liewcf/hydrogen-review-skill/releases/tag/v0.1.0';
const movieModeReleaseUrl = 'https://github.com/liewcf/movie-mode/releases/tag/v0.3.0';
const resizerStoreUrl = 'https://chromewebstore.google.com/detail/frens-window-resizer/gnlehmpnihekcfhjlncjejfjpeeiadfc';
const resizerReleaseUrl = 'https://github.com/liewcf/frens-window-resizer/releases/tag/1.0.2';
const movieModeDownloadUrl = 'https://github.com/liewcf/movie-mode/releases/download/v0.3.0/MovieMode-v0.3.0.zip';

const featuredProjects = [
	{
		slug: 'simready-glb-tools',
		title: 'SimReady GLB Tools',
		summary: 'Search and preview NVIDIA SimReady 3D models for Three.js. Download only the GLB files you need and generate credits.',
		categories: ['Developer Tool', '3D'],
	},
	{
		slug: 'malaysia-persona',
		title: 'Malaysia Persona',
		summary: 'Explore 150,000 synthetic Malaysian profiles from NVIDIA. Save a panel to compare two versions of a page.',
		categories: ['Developer Tool', 'Research'],
	},
	{
		slug: 'youtube-watchlist-manager',
		title: watchLaterTitle,
		summary: 'A Chrome extension that speeds up YouTube Watch Later cleanup with checkboxes, batch removal, and watched-first sorting.',
		categories: ['Chrome Extension', 'JavaScript', 'YouTube'],
	},
	{
		slug: 'enjinmel-smtp',
		title: 'EnjinMel SMTP',
		summary: 'A WordPress plugin that routes site email through the Enginemailer REST API for more reliable delivery.',
		categories: ['WordPress', 'Email', 'Plugin'],
	},
	{
		slug: 'imagezoom',
		title: 'Image Zoom',
		summary: 'Double-click a photo or screenshot in Chrome to zoom in. The rest of the page stays the same size.',
		categories: ['Chrome Extension', 'JavaScript', 'Utility'],
	},
	{
		slug: 'rewrite-text-shortcut',
		title: 'Rewrite Text',
		summary: 'A macOS shortcut that uses on-device Apple Intelligence to make English drafts clearer and more concise.',
		categories: ['macOS', 'Productivity'],
	},
];

const catalogProjects = [
	...featuredProjects,
	{
		slug: 'agent-skills',
		title: 'Agent Skills',
		summary: 'A collection of skills for Codex and other coding assistants. Review a plan, check a GitHub project or find out why your code is slow.',
	},
	{
		slug: 'auto-tomato',
		title: 'Auto-Tomato',
		summary: 'A native macOS menu-bar Pomodoro timer that follows keyboard and mouse activity, counting focused work as active time and breaks as wall-clock time.',
	},
	{
		slug: 'frens-window-resizer',
		title: 'Frens Window Resizer',
		summary: 'Resize your Chrome window to a phone or tablet preset, then restore its previous size and position.',
	},
	{
		slug: 'hydrogen-review-skill',
		title: 'Hydrogen Review',
		summary: 'A retired Codex skill that used Gemini through Antigravity for a second code review.',
	},
	{
		slug: 'movie-mode',
		title: 'MovieMode',
		summary: 'A macOS menu bar app that blacks out extra displays while you watch on one screen.',
	},
	{
		slug: 'project-memory',
		title: 'Project Memory',
		summary: 'Pick up a coding task in Codex, Claude Code, or OpenCode. Shared Markdown files record what you decided, what you checked, and what to do next.',
	},
	{
		slug: 'public-draft-share',
		title: 'Public Draft Share',
		summary: 'Share a WordPress draft for review. Anyone with the link can read it without an account. You can choose when the link expires or disable it.',
	},
	{
		slug: 'rate-photos',
		title: 'Rate Photos',
		summary: 'Ask Codex to shortlist photos for a specific occasion or rate an album in Apple Photos on your Mac.',
	},
	{
		slug: 'verified-person-research',
		title: 'Verified Person Research',
		summary: 'A Codex skill that produces cited, evidence-bounded professional background research without inventing missing facts.',
	},
];

const sourcedUpdates = [
	{
		slug: 'agent-skills-repo-booster-optimize-code',
		title: 'Agent Skills adds GitHub Repo Booster and Code Optimisation',
		project: 'agent-skills',
		date: 'December 30, 2026',
		source: 'https://github.com/liewcf/agent-skills/commit/18d37c17ea55c0617c43b5b5fb3e7d1d0cb9593c',
	},
	{
		slug: 'rate-photos-shortlist',
		title: 'Rate Photos can shortlist your holiday shots',
		project: 'rate-photos',
		date: 'December 28, 2026',
		source: 'https://github.com/liewcf/rate-photos/commit/4fd2e374a61e2e080d054f7a8d4be8cf9ad210ad',
	},
	{
		slug: 'simready-glb-tools-first-light',
		title: 'First Light, a Three.js demo with SimReady GLB Tools',
		project: 'simready-glb-tools',
		date: 'December 27, 2026',
		source: 'https://github.com/liewcf/simready-glb-tools/releases/tag/v1.0.0',
		download: 'https://github.com/liewcf/simready-glb-tools/releases/download/v1.0.0/First-Light.html',
	},
	{
		slug: 'malaysia-persona-1-0-0',
		title: 'Try Malaysia Personas v1.0.0 in your browser',
		project: 'malaysia-persona',
		date: 'December 27, 2026',
		source: 'https://github.com/liewcf/malaysia-persona/releases/tag/v1.0.0',
	},
	{
		slug: 'malaysia-persona-page-comparison',
		title: 'Compare two checkout pages with Malaysia Persona',
		project: 'malaysia-persona',
		date: 'December 26, 2026',
		source: 'https://github.com/liewcf/malaysia-persona/blob/4ae68e2895cc509ed5359be674d9c68e1c25a196/README.md',
	},
	{
		slug: 'frens-window-resizer-1-0-2',
		title: 'Frens Window Resizer 1.0.2 removes the browsing-history warning',
		project: 'frens-window-resizer',
		date: 'December 25, 2026',
		source: resizerReleaseUrl,
	},
	{
		slug: 'imagezoom-0-2-0',
		title: 'Image Zoom 0.2.0 in 15 seconds',
		project: 'imagezoom',
		date: 'December 24, 2026',
		source: 'https://github.com/liewcf/imagezoom/releases/tag/v0.2.0',
	},
	{
		slug: 'imagezoom-0-1-6',
		title: 'Image Zoom v0.1.6 skips hidden images',
		project: 'imagezoom',
		date: 'December 22, 2026',
		source: 'https://github.com/liewcf/imagezoom/commit/81c22325a38d135f511e02c4d586c1c686e185d7',
	},
	{
		slug: 'enjinmel-smtp-0-2-7',
		title: 'EnjinMel SMTP 0.2.7 fixes unintended recipients and email logging',
		project: 'enjinmel-smtp',
		date: 'December 12, 2026',
		source: 'https://github.com/liewcf/enjinmel-smtp/releases/tag/v0.2.7',
		download: 'https://github.com/liewcf/enjinmel-smtp/releases/download/v0.2.7/enjinmel-smtp.0.2.7.zip',
	},
	{
		slug: 'public-draft-share-1-0-3',
		title: 'Public Draft Share 1.0.3 checks when preview links expire',
		project: 'public-draft-share',
		date: 'December 12, 2026',
		source: 'https://github.com/liewcf/public-draft-share/releases/tag/v1.0.3',
		download: 'https://github.com/liewcf/public-draft-share/releases/download/v1.0.3/public-draft-share-1.0.3.zip',
	},
	{
		slug: 'verified-person-research-0-2',
		title: 'Verified Person Research v0.2',
		project: 'verified-person-research',
		date: 'December 2, 2026',
		source: 'https://github.com/liewcf/verified-person-research/blob/7707f378ba1ad5e0f726285099a375e35fee47b6/RELEASES.md#v02--research-routing-and-evidence-safeguards',
	},
	{
		slug: 'movie-mode-0-3-0',
		title: 'MovieMode v0.3.0 starts when you open the app',
		project: 'movie-mode',
		date: 'December 1, 2026',
		source: movieModeReleaseUrl,
	},
	{
		slug: 'hydrogen-review-retired',
		title: 'Hydrogen Review has been retired',
		project: 'hydrogen-review-skill',
		date: 'November 30, 2026',
		source: hydrogenReviewReleaseUrl,
	},
	{
		slug: 'imagezoom-0-1-5',
		title: 'Image Zoom 0.1.5 fixes zoom and pan on more sites',
		project: 'imagezoom',
		date: 'November 29, 2026',
		source: 'https://github.com/liewcf/imagezoom/commit/7e7da46c42cbebd7f5803d9ad42b37bb87dd1265',
	},
	{
		slug: 'rewrite-text-1-0-0',
		title: 'Rewrite Text v1.0.0 is now available',
		project: 'rewrite-text-shortcut',
		date: 'November 29, 2026',
		source: rewriteTextReleaseUrl,
	},
	{
		slug: 'youtube-watchlist-manager-0-1-7',
		title: `${watchLaterTitle} 0.1.7 fixes sorting and selection`,
		project: 'youtube-watchlist-manager',
		date: 'November 29, 2026',
		source: watchLaterStoreUrl,
	},
	{
		slug: 'hydrogen-review-public-launch',
		title: 'Hydrogen Review is now public',
		project: 'hydrogen-review-skill',
		date: 'November 28, 2026',
		source: 'https://github.com/liewcf/hydrogen-review-skill/commit/35f68b5cae6d3eadce53ebec38904dfeb05caa78',
	},
	{
		slug: 'project-memory-cross-agent-handoffs',
		title: 'Project Memory adds handoffs between Codex, Claude Code, and OpenCode',
		project: 'project-memory',
		date: 'November 20, 2026',
		source: 'https://github.com/liewcf/project-memory/commit/1ce5fd929c3f98f1722ef229436bb42d635f1321',
	},
	{
		slug: 'public-draft-share-1-0-2-preview-links',
		title: 'Public Draft Share 1.0.2 disables preview links while a post is in the trash',
		project: 'public-draft-share',
		date: 'October 9, 2026',
		source: 'https://github.com/liewcf/public-draft-share/releases/tag/v1.0.2',
	},
	{
		slug: 'imagezoom-0-1-4-overlay-listeners',
		title: 'ImageZoom 0.1.4 limits event handling to the open overlay',
		project: 'imagezoom',
		date: 'September 22, 2026',
	},
	{
		slug: 'youtube-watchlist-manager-0-1-6-watched-first',
		title: `${watchLaterTitle} 0.1.6 fixes watched-first sorting`,
		project: 'youtube-watchlist-manager',
		date: 'September 22, 2026',
	},
	{
		slug: 'verified-person-research-evidence-guidance',
		title: 'Verified Person Research clarifies evidence and identity rules',
		project: 'verified-person-research',
		date: 'September 8, 2026',
	},
	{
		slug: 'enjinmel-smtp-wordpress-7-1-rc4-check',
		title: 'EnjinMel SMTP records WordPress 7.1-RC4 compatibility checks',
		project: 'enjinmel-smtp',
		date: 'August 19, 2026',
	},
];

const publishedUpdates = [
	...sourcedUpdates,
	{
		slug: 'auto-tomato-1-1-1-manual-package',
		title: 'Auto-Tomato 1.1.1 manual package verified',
		project: 'auto-tomato',
		date: 'July 31, 2026',
	},
	{
		slug: 'verified-person-research-codex-first-release',
		title: 'Verified Person Research completed its Codex-first verification',
		project: 'verified-person-research',
		date: 'July 15, 2026',
	},
];

const publicArtifacts = [
	'favicon.ico',
	'assets/favicon.svg',
	'assets/apple-touch-icon.png',
	'assets/fonts/outfit-latin.woff2',
	'assets/grain.svg',
	'assets/liewcf-profile.avif',
	'assets/liewcf-profile.webp',
	'assets/liewcf-profile.jpg',
	'assets/og-image.jpg',
	'robots.txt',
	'sitemap.xml',
	'index.md',
	'llms.txt',
	'.well-known/security.txt',
	'.well-known/api-catalog.json',
	'.well-known/agent-skills/index.json',
	'.well-known/agent-skills/liewcf-profile/SKILL.md',
];

test('production output is generated by Astro with stable public artifacts', async () => {
	const packageJson = JSON.parse(await readFile('package.json', 'utf8'));
	const astroConfig = await readFile('astro.config.mjs', 'utf8');
	const directDependencies = {
		...packageJson.dependencies,
		...packageJson.devDependencies,
	};

	expect(packageJson.scripts.dev).toContain('astro dev');
	expect(packageJson.scripts.preview).toContain('astro preview');
	expect(packageJson.scripts.build).toBe('astro build');
	expect(directDependencies.astro).toBeDefined();
	for (const excludedDependency of [
		'vite',
		'@astrojs/cloudflare',
		'@astrojs/node',
		'@astrojs/react',
		'react',
		'tailwindcss',
	]) {
		expect(directDependencies).not.toHaveProperty(excludedDependency);
	}
	expect(astroConfig).toContain("output: 'static'");
	expect(astroConfig).not.toContain('adapter:');

	for (const path of [
		'index.html',
		'about/index.html',
		'contact/index.html',
		'projects/index.html',
		...catalogProjects.map(({ slug }) => `projects/${slug}/index.html`),
		'updates/index.html',
		'updates/rss.xml',
		'404.html',
		'styles.css',
		'_redirects',
		'_headers',
		...publicArtifacts,
	]) {
		await expect(readFile(`dist/${path}`)).resolves.toBeDefined();
	}
});

test('established public asset, crawler, well-known, and agent URLs resolve from production output', async ({ request }) => {
	for (const artifact of publicArtifacts) {
		const path = `/${artifact}`;
		const response = await request.get(path);
		expect(response.status(), `${path} should resolve from the production preview`).toBe(200);
	}
});

test('every published human page has unique truthful metadata and only the homepage emits structured data', async ({ page, request }) => {
	const publishedPages = [
		...publishedUpdates.map(({ slug, title }) => [`/updates/${slug}/`, `${title} | Updates | Liew CheonFong`]),
		...catalogProjects.map(({ slug, title }) => [`/projects/${slug}/`, `${title} | Projects | Liew CheonFong`]),
		['/', 'Liew CheonFong | WordPress Tools, Developer Utilities, and Practical Websites'],
		['/contact/', 'Contact | Liew CheonFong'],
		['/about/', 'About Liew CheonFong | Practical Tools and Durable Websites'],
		['/projects/', 'Projects | Liew CheonFong'],
		['/updates/', 'Updates | Liew CheonFong'],
	] as const;
	await checkPublishedPages(page, request, publishedPages);
});

test('about page has unique canonical metadata, factual scope, and the contact link', async ({ page }) => {
	const response = await page.goto('/about/');

	expect(response?.status()).toBe(200);
	await expect(page).toHaveTitle('About Liew CheonFong | Practical Tools and Durable Websites');
	await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /WordPress.*macOS.*browser extensions.*developer tools.*durable websites/i);
	await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://liewcf.org/about/');
	await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'About Liew CheonFong');
	await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', 'https://liewcf.org/about/');
	await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content', 'About Liew CheonFong');

	await expect(page.getByRole('heading', { level: 1, name: 'Practical work, built to stay useful.' })).toBeVisible();
	const mainText = await page.locator('main').innerText();
	expect(mainText).toContain(watchLaterTitle);
	for (const theme of ['WordPress', 'macOS', 'browser extensions', 'developer tools', 'websites', 'what I changed and tested', 'limits']) {
		expect(mainText.toLowerCase()).toContain(theme.toLowerCase());
	}
	for (const unsupportedClaim of ['award-winning', 'worked at', 'clients include', 'used by', 'downloads', 'years of experience']) {
		expect(mainText.toLowerCase()).not.toContain(unsupportedClaim);
	}
	expect(mainText).not.toMatch(/\b(?:19|20)\d{2}\b/);

	await expect(page.locator('form')).toHaveCount(0);
	await expect(page.getByRole('link', { name: 'Contact Liew CheonFong' })).toHaveAttribute('href', '/contact/');
	await expect(page.locator('main a[href="/projects/project-memory/"]')).toBeVisible();
});

test('shared shell skip link moves keyboard focus to main content', async ({ page }) => {
	await page.goto('/about/');
	await page.keyboard.press('Tab');

	const skipLink = page.getByRole('link', { name: 'Skip to content' });
	await expect(skipLink).toBeFocused();
	await skipLink.press('Enter');
	await expect(page.locator('main')).toBeFocused();
});

test('representative page types remain keyboard-usable and readable without horizontal overflow', async ({ page }) => {
	const paths = [
		['/', true],
		['/about/', true],
		['/contact/', true],
		['/projects/', true],
		...catalogProjects.map(({ slug }) => [`/projects/${slug}/`, true] as const),
		['/updates/', true],
		['/updates/agent-skills-repo-booster-optimize-code/', true],
		['/updates/rate-photos-shortlist/', true],
		['/updates/malaysia-persona-1-0-0/', true],
		['/updates/simready-glb-tools-first-light/', true],
		['/updates/enjinmel-smtp-0-2-7/', true],
		['/updates/frens-window-resizer-1-0-2/', true],
		['/updates/imagezoom-0-2-0/', true],
		['/updates/imagezoom-0-1-6/', true],
		['/updates/hydrogen-review-retired/', true],
		['/updates/project-memory-cross-agent-handoffs/', true],
		['/updates/public-draft-share-1-0-3/', true],
		['/updates/public-draft-share-1-0-2-preview-links/', true],
		['/updates/auto-tomato-1-1-1-manual-package/', true],
		['/updates/verified-person-research-codex-first-release/', true],
		['/this-route-does-not-exist/', false],
	] as const;

	for (const viewport of [
		{ width: 1440, height: 900 },
		{ width: 390, height: 844 },
	]) {
		await page.setViewportSize(viewport);
		for (const [path, hasPrimaryNavigation] of paths) {
			await page.goto(path);
			await expect(page.getByRole('navigation', { name: 'Primary navigation' })).toHaveCount(hasPrimaryNavigation ? 1 : 0);
			await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
			if (hasPrimaryNavigation) {
				const hiddenSkipLink = page.getByRole('link', { name: 'Skip to content' });
				const box = await hiddenSkipLink.boundingBox();
				expect(box && box.y + box.height).toBeLessThanOrEqual(0);
			}
			await page.keyboard.press('Tab');
			const firstKeyboardLink = hasPrimaryNavigation
				? page.getByRole('link', { name: 'Skip to content' })
				: page.getByRole('link', { name: 'Go home' });
			await expect(firstKeyboardLink).toBeFocused();
			await expect(firstKeyboardLink).toHaveCSS('outline-style', 'solid');
			const dimensions = await page.evaluate(() => ({
				clientWidth: document.documentElement.clientWidth,
				scrollWidth: document.documentElement.scrollWidth,
			}));
			expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
		}
	}
});

test('Project live URLs accept only credential-free HTTP and HTTPS destinations', () => {
	for (const scheme of ['http', 'https', 'ftp']) {
		for (const authority of ['example.org', 'localhost:4321', 'user@example.org']) {
			for (const path of ['', '/a-b', '/case?q=1#part']) {
				const url = `${scheme}://${authority}${path}`;
				expect(projectLiveUrl.safeParse(url).success, url).toBe(scheme !== 'ftp' && !authority.includes('@'));
			}
		}
	}

	for (const invalidUrl of [
		'malformed',
		'javascript:alert(1)',
		'ftp://example.com/project',
		'https://user@example.com/project',
		'https://user:password@example.com/project',
	]) {
		expect(projectLiveUrl.safeParse(invalidUrl).success).toBe(false);
	}
});

test('project catalog lists published projects in order with accessible filtering and links', async ({ page }) => {
	const response = await page.goto('/projects/');
	expect(response?.status()).toBe(200);
	await expect(page).toHaveTitle('Projects | Liew CheonFong');
	await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://liewcf.org/projects/');

	const cards = page.locator('.catalog-section .project-card');
	await expect(cards).toHaveCount(catalogProjects.length);
	await expect(cards.getByRole('heading', { level: 3 })).toHaveText(catalogProjects.map(({ title }) => title));
	await cards.first().scrollIntoViewIfNeeded();
	await expect(cards.first()).toHaveCSS('opacity', '1');

	for (const [index, { slug, title }] of catalogProjects.entries()) {
		const card = cards.nth(index);
		await expect(card.getByRole('link', { name: title, exact: true })).toHaveAttribute('href', `/projects/${slug}/`);
		await expect(card.getByRole('link', { name: `View project ${title}`, exact: true })).toHaveAttribute(
			'href',
			`/projects/${slug}/`,
		);
		if (slug === 'auto-tomato') {
			await expect(card.locator('a[href*="github.com"]')).toHaveCount(0);
		} else {
			await expect(card.locator('.project-repo')).toHaveText(`liewcf/${slug}`);
			await expect(card.getByRole('link', { name: `View ${title} on GitHub` })).toHaveAttribute(
				'href',
				`https://github.com/liewcf/${slug}`,
			);
		}
	}

	const filters = page.getByRole('group', { name: 'Filter projects by category' });
	const status = page.getByRole('status');
	await filters.getByRole('button', { name: 'WordPress' }).click();
	await expect(status).toHaveText('2 projects in WordPress');
	await expect(cards.filter({ hasText: 'EnjinMel SMTP' })).toBeVisible();
	await expect(cards.filter({ hasText: 'Public Draft Share' })).toBeVisible();
	await expect(cards.filter({ hasText: 'Image Zoom' })).toBeHidden();

	await filters.getByRole('button', { name: 'Chrome Extension' }).click();
	await expect(status).toHaveText('3 projects in Chrome Extension');
	await expect(cards.filter({ hasText: 'Frens Window Resizer' })).toBeVisible();
	await expect(cards.filter({ hasText: watchLaterTitle })).toBeVisible();
	await expect(cards.filter({ hasText: 'Image Zoom' })).toBeVisible();

	await filters.getByRole('button', { name: 'Developer Tool' }).click();
	await expect(status).toHaveText('6 projects in Developer Tool');
	await expect(cards.filter({ hasText: 'Agent Skills' })).toBeVisible();
	await expect(cards.filter({ hasText: 'SimReady GLB Tools' })).toBeVisible();
	await expect(cards.filter({ hasText: 'Hydrogen Review' })).toBeVisible();
	await expect(cards.filter({ hasText: 'Malaysia Persona' })).toBeVisible();
	await expect(cards.filter({ hasText: 'Project Memory' })).toBeVisible();
	await expect(cards.filter({ hasText: 'Verified Person Research' })).toBeVisible();

	await filters.getByRole('button', { name: 'macOS' }).click();
	await expect(status).toHaveText('4 projects in macOS');
	await expect(cards.filter({ hasText: 'Rate Photos' })).toBeVisible();
	await expect(cards.filter({ hasText: 'Auto-Tomato' })).toBeVisible();
	await expect(cards.filter({ hasText: 'MovieMode' })).toBeVisible();
	await expect(cards.filter({ hasText: 'Rewrite Text' })).toBeVisible();
	await expect(cards.filter({ hasText: 'Verified Person Research' })).toBeHidden();
});

test('published project details are canonical case studies with factual Updates and conditional metadata', async ({ page }) => {
	for (const project of catalogProjects) {
		const response = await page.goto(`/projects/${project.slug}/`);
		expect(response?.status()).toBe(200);
		await expect(page).toHaveTitle(`${project.title} | Projects | Liew CheonFong`);
		await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
			'href',
			`https://liewcf.org/projects/${project.slug}/`,
		);
		await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
		await expect(page.getByRole('heading', { level: 1, name: project.title })).toBeVisible();
		if (project.slug === 'youtube-watchlist-manager') {
			await expect(page.getByRole('link', { name: `Get ${watchLaterTitle} in the Chrome Web Store` })).toHaveAttribute('href', watchLaterStoreUrl);
		}
		if (project.slug === 'rewrite-text-shortcut') {
			await expect(page.getByRole('link', { name: 'Download Rewrite Text v1.0.0' })).toHaveAttribute('href', rewriteTextDownloadUrl);
		}
		if (project.slug === 'frens-window-resizer') {
			await expect(page.getByRole('link', { name: 'Add to Chrome', exact: true })).toHaveAttribute('href', resizerStoreUrl);
		}
		if (project.slug === 'movie-mode') {
			await expect(page.getByRole('link', { name: 'Download MovieMode v0.3.0' })).toHaveAttribute('href', movieModeDownloadUrl);
		}
		if (project.slug === 'hydrogen-review-skill') {
			await expect(page.locator('.project-meta').getByText('Retired', { exact: true })).toBeVisible();
			await expect(page.getByRole('link', { name: 'Retirement notice on GitHub' })).toHaveAttribute('href', hydrogenReviewReleaseUrl);
		}
		if (project.slug === 'auto-tomato') {
			await expect(page.locator('main a[href*="github.com"]')).toHaveCount(0);
		} else {
			await expect(page.getByRole('link', { name: 'View on GitHub' })).toHaveAttribute(
				'href',
				`https://github.com/liewcf/${project.slug}`,
			);
		}
		await expect(page.getByRole('heading', { level: 2, name: 'Updates' })).toBeVisible();
		const expectedUpdates = publishedUpdates.filter((update) => update.project === project.slug);
		await expect(page.locator('.update-timeline').getByRole('link')).toHaveText(expectedUpdates.map(({ title }) => title));
		for (const { title } of expectedUpdates) await expect(page.getByRole('link', { name: title, exact: true })).toBeVisible();
		await expect(page.getByText('No Updates have been published for this Project yet.')).toHaveCount(expectedUpdates.length === 0 ? 1 : 0);
	}

	for (const slug of ['verified-person-research', 'auto-tomato']) {
		await page.goto(`/projects/${slug}/`);
		for (const heading of ['The problem', 'Important decisions', 'Implementation', 'Verification evidence', 'Limitations and status']) {
			await expect(page.getByRole('heading', { level: 2, name: heading })).toBeVisible();
		}
	}

	await page.goto('/projects/auto-tomato/');
	await expect(page.locator('main')).toContainText('156 XCTest tests');
	await expect(page.locator('main')).toContainText('not notarized');
	await page.goto('/projects/verified-person-research/');
	await expect(page.locator('main')).toContainText('227 requirements');
	await expect(page.locator('main')).toContainText('49 evaluation cases');

	await page.goto('/projects/enjinmel-smtp/');
	await expect(page.locator('.project-meta')).toContainText('Maintained');
	await page.goto('/projects/imagezoom/');
	await expect(page.locator('.project-meta')).not.toContainText('Status');
	await expect(page.getByRole('link', { name: 'Visit project' })).toHaveCount(0);
	await expect(page.getByRole('img', { name: /monarch butterfly/i })).toBeVisible();
	await expect(page.getByRole('heading', { level: 2, name: 'Useful administration' })).toHaveCount(0);
});

test('Image Zoom offers a direct install and an on-demand video from the launch update', async ({ page }) => {
	const store = 'https://chromewebstore.google.com/detail/lkegbkodpcgmeaphnkmfcbdmdbnnaini';
	const cover = await publishedAsset('https://liewcf.org/uploads/imagezoom/monarch-zoom-social.jpg');
	const response = await page.goto('/updates/imagezoom-0-2-0/');
	expect(response?.status()).toBe(200);
	await expect(page.getByRole('link', { name: 'Add to Chrome', exact: true })).toHaveAttribute('href', store);
	await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', cover);
	await page.getByRole('link', { name: 'Watch the 15-second demo' }).click();
	await expect(page).toHaveURL(/\/projects\/imagezoom\/#demo$/);
	await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', cover);
	await expect(page.getByRole('link', { name: 'Add to Chrome', exact: true })).toHaveAttribute('href', store);
	const player = page.locator('#demo video');
	await expect(player).toBeInViewport();
	await expect(player).toHaveAttribute('preload', 'none');
	await expect(player).toHaveJSProperty('controls', true);
	await expect(player).toHaveJSProperty('autoplay', false);
	await expect(player).toHaveAttribute('poster', await publishedAsset('/uploads/imagezoom/timetable.jpg'));
	await expect(player).toHaveAttribute('src', await publishedAsset('/uploads/imagezoom/image-zoom-0.2.0.mp4'));
	await expect(player.locator('track[kind="captions"][srclang="en"]')).toHaveAttribute('src', await publishedAsset('/uploads/imagezoom/image-zoom-en.vtt'));
	await expect(page.getByRole('link', { name: 'add Image Zoom to Chrome', exact: true })).toHaveAttribute('href', store);
});

test('Updates index publishes factual Project-linked entries in reverse chronology', async ({ page }) => {
	const response = await page.goto('/updates/');

	expect(response?.status()).toBe(200);
	await expect(page).toHaveTitle('Updates | Liew CheonFong');
	await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://liewcf.org/updates/');
	await expect(page.getByRole('heading', { level: 1, name: 'Progress, connected to the work.' })).toBeVisible();
	await expect(page.getByRole('heading', { level: 2, name: 'Latest Updates' })).toBeVisible();
	await expect(page.getByText(/No Updates have been published yet/)).toHaveCount(0);
	const updates = page.locator('.update-timeline li');
	await expect(updates).toHaveCount(publishedUpdates.length);
	await expect(updates.getByRole('link')).toHaveText(publishedUpdates.map(({ title }) => title));
	await expect(updates.locator('time')).toHaveText(publishedUpdates.map(({ date }) => date));
	for (const [index, { slug }] of publishedUpdates.entries()) {
		await expect(updates.getByRole('link').nth(index)).toHaveAttribute('href', `/updates/${slug}/`);
	}
	expect((await page.locator('main').innerText()).toLowerCase()).not.toContain('blog');

	for (const { slug, project } of publishedUpdates) {
		const projectTitle = catalogProjects.find((entry) => entry.slug === project)!.title;
		await page.goto(`/updates/${slug}/`);
		await expect(page.getByRole('link', { name: projectTitle, exact: true })).toHaveAttribute('href', `/projects/${project}/`);
		await expect(page.locator('.update-content')).not.toBeEmpty();
		if (slug === 'malaysia-persona-1-0-0') {
			await expect(page.getByRole('link', { name: 'Try the Malaysia Personas demo' })).toHaveAttribute('href', 'https://liewcf.github.io/malaysia-persona/');
		}
		if (slug === 'enjinmel-smtp-0-2-7') {
			await expect(page.locator('.update-entry')).not.toContainText(/release candidate/i);
		}
		if (slug === 'frens-window-resizer-1-0-2') {
			await expect(page.locator('.update-content').getByRole('link', { name: 'Chrome Web Store' })).toHaveAttribute('href', resizerStoreUrl);
		}
		if (slug === 'simready-glb-tools-first-light') {
			const still = page.locator('.update-content img');
			await expect(still).toHaveAttribute('src', await publishedAsset('/uploads/simready-glb-tools/first-light-opening.webp'));
			await expect(still).toHaveJSProperty('naturalWidth', 1440);
		}
		if (slug === 'hydrogen-review-public-launch') {
			await expect(page.getByRole('link', { name: 'Hydrogen Review has been retired' })).toHaveAttribute('href', '/updates/hydrogen-review-retired/');
		}
		const update = sourcedUpdates.find((entry) => entry.slug === slug);
		if (update) {
			if (update.download) {
				await expect(page.getByRole('link', { name: /^Download / })).toHaveAttribute('href', update.download);
			}
			const sources = page.locator('.update-content a');
			expect(await sources.count()).toBeGreaterThan(0);
			const sourceUrls = await sources.evaluateAll((links) => links.map((link) => link.getAttribute('href')));
			if (update.source) {
				expect(sourceUrls).toContain(update.source);
			} else {
				for (const sourceUrl of sourceUrls) {
					expect(sourceUrl).toMatch(/^https:\/\/github\.com\/liewcf\/[^/]+\/commit\/[a-f0-9]{40}$/);
				}
			}
		}
	}
});

test('production routes and public artifacts exclude drafts and acceptance fixtures', async () => {
	for (const [directory, expected] of [
		['projects', catalogProjects],
		['updates', publishedUpdates],
	] as const) {
		const entries = await readdir(`dist/${directory}`, { withFileTypes: true });
		expect(entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort())
			.toEqual(expected.map(({ slug }) => slug).sort());
	}

	const paths = (await listFiles('dist')).filter((path) => (
		/\.(?:html|xml|md|txt|json|js|css|svg)$/.test(path) || /\/(?:_headers|_redirects)$/.test(path)
	));
	for (const path of paths) {
		const output = await readFile(path, 'utf8');
		for (const marker of ['draft-preview', 'Draft preview', 'Draft Update preview', 'acceptance-fixture', 'Published Update fixture']) {
			expect(output, `${path} must exclude ${marker}`).not.toContain(marker);
		}
	}
});

test('Updates RSS is valid, production-canonical, and synchronized with published Project relationships', async ({ page }) => {
	const response = await page.goto('/updates/rss.xml');

	expect(response?.status()).toBe(200);
	expect(response?.headers()['content-type']).toContain('xml');
	const body = await response?.text() ?? '';
	expect(body).toContain('<rss version="2.0">');
	expect(body).toContain('<link>https://liewcf.org/updates/</link>');
	expect(body).toContain('<language>en</language>');
	expect(body).toContain('<channel>');
	expect(body.match(/<item>/g)).toHaveLength(publishedUpdates.length);

	const parseResult = await page.evaluate((xml) => {
		const document = new DOMParser().parseFromString(xml, 'application/xml');
		return {
			items: [...document.querySelectorAll('item')].map((item) => ({
				link: item.querySelector('link')?.textContent,
				publishedAt: item.querySelector('pubDate')?.textContent,
				project: item.querySelector('category')?.textContent,
				projectUrl: item.querySelector('category')?.getAttribute('domain'),
			})),
			parseErrors: document.querySelectorAll('parsererror').length,
			root: document.documentElement.localName,
		};
	}, body);
	expect(parseResult).toEqual({
		items: publishedUpdates.map(({ slug, project, date }) => ({
			link: `https://liewcf.org/updates/${slug}/`,
			publishedAt: new Date(`${date} 00:00:00 UTC`).toUTCString(),
			project: catalogProjects.find((entry) => entry.slug === project)!.title,
			projectUrl: `https://liewcf.org/projects/${project}/`,
		})),
		parseErrors: 0,
		root: 'rss',
	});

	const headers = await readFile('dist/_headers', 'utf8');
	expect(headers).toContain('/updates/rss.xml');
	expect(headers).toContain('Content-Type: application/rss+xml; charset=utf-8');
});

test('homepage preserves reveal fallback, reduced motion, and visible keyboard focus', async ({ page }) => {
	await page.addInitScript(() => {
		Reflect.deleteProperty(window, 'IntersectionObserver');
	});
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/');

	await expect(page.locator('.hero-copy')).toHaveClass(/is-revealed/);
	await expect(page.locator('.project-card')).toHaveCount(featuredProjects.length);
	await expect(page.locator('.project-card.is-revealed')).toHaveCount(featuredProjects.length);

	const transitionDuration = await page.locator('.hero-copy').evaluate(
		(element) => Number.parseFloat(getComputedStyle(element).transitionDuration),
	);
	expect(transitionDuration).toBeLessThanOrEqual(0.001);

	await page.keyboard.press('Tab');
	const skipLink = page.getByRole('link', { name: 'Skip to content' });
	await expect(skipLink).toBeFocused();
	await expect(skipLink).toHaveCSS('outline-style', 'solid');
});

test('static profile page loads with key content and links', async ({ page }) => {
	await page.goto('/');

	await expect(page).toHaveTitle(/Liew CheonFong/);
	await expect(page.getByRole('heading', { name: "Hello, I'm Liew CheonFong" })).toBeVisible();
	const portrait = page.getByRole('img', { name: 'Portrait of Liew CheonFong' });
	await expect(portrait).toBeVisible();
	await expect(portrait).toHaveAttribute('width', /^[1-9]\d*$/);
	await expect(portrait).toHaveAttribute('height', /^[1-9]\d*$/);
	await expect(portrait).toHaveAttribute('fetchpriority', 'high');
	await expect(portrait).toHaveAttribute('decoding', 'async');
	await expect(page.locator('source[type="image/avif"]')).toHaveAttribute('srcset', await publishedAsset('/assets/liewcf-profile.avif'));
	await expect(page.locator('source[type="image/webp"]')).toHaveAttribute('srcset', await publishedAsset('/assets/liewcf-profile.webp'));

	const profileLinks = page.getByRole('navigation', { name: 'Profile links' });
	await expect(profileLinks.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact/');
	await expect(profileLinks.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/liewcf');
	await expect(profileLinks.getByRole('link', { name: 'GitHub' })).toHaveAttribute('target', '_blank');
	await expect(profileLinks.getByRole('link', { name: 'GitHub' })).toHaveAttribute('rel', /noopener/);
	await expect(profileLinks.getByRole('link', { name: 'Facebook' })).toHaveAttribute(
		'href',
		'https://www.facebook.com/LiewCheonFong',
	);
	await expect(profileLinks.getByRole('link', { name: 'Facebook' })).toHaveAttribute('target', '_blank');
	await expect(profileLinks.getByRole('link', { name: 'Facebook' })).toHaveAttribute('rel', /noopener/);

	await expect(page.getByRole('heading', { name: 'Selected projects from my workbench.' })).toBeVisible();
	await expect(page.locator('.focus-grid a[href="/projects/public-draft-share/"]')).toBeVisible();
	const projectCards = page.locator('#project-grid .project-card');
	await expect(projectCards).toHaveCount(featuredProjects.length);
	await expect(projectCards.locator('.project-repo')).toHaveText(featuredProjects.map(({ slug }) => `liewcf/${slug}`));
	for (const { slug, title } of featuredProjects) {
		await expect(projectCards.filter({ hasText: title })).toBeVisible();
		await expect(page.getByRole('link', { name: `View ${title} on GitHub` })).toHaveAttribute('href', `https://github.com/liewcf/${slug}`);
	}

	const jsonldScript = page.locator('script[type="application/ld+json"]');
	await expect(jsonldScript).toHaveCount(1);
	const jsonld = JSON.parse(await jsonldScript.innerText());
	expect(jsonld['@graph']).toBeDefined();
	const graph = jsonld['@graph'] as Array<Record<string, unknown>>;
	const types = graph.map((n) => n['@type']);
	expect(types).toContain('Person');
	expect(types).toContain('WebSite');

	const person = graph.find((node) => node['@type'] === 'Person');
	expect(person).toMatchObject({
		'@id': 'https://liewcf.org/#person',
		name: 'Liew CheonFong',
		url: 'https://liewcf.org/',
		image: 'https://liewcf.org/assets/liewcf-profile.jpg',
		email: 'mailto:liewcf@gmail.com',
	});
	expect(person?.sameAs).toEqual(['https://github.com/liewcf', 'https://www.facebook.com/LiewCheonFong']);

	const website = graph.find((node) => node['@type'] === 'WebSite');
	expect(website).toMatchObject({
		'@id': 'https://liewcf.org/#website',
		name: 'Liew CheonFong',
		url: 'https://liewcf.org/',
		publisher: { '@id': 'https://liewcf.org/#person' },
		inLanguage: 'en',
	});
});

test('static project filters narrow the curated project list', async ({ page }) => {
	await page.goto('/');

	const filters = page.getByRole('group', { name: 'Filter projects by category' });
	const allButton = filters.getByRole('button', { name: 'All' });
	const wordpressButton = filters.getByRole('button', { name: 'WordPress' });
	const chromeExtensionButton = filters.getByRole('button', { name: 'Chrome Extension' });
	const macosButton = filters.getByRole('button', { name: 'macOS' });
	const status = page.getByRole('status');
	const projectCards = page.locator('#project-grid .project-card');

	await expect(allButton).toHaveAttribute('aria-pressed', 'true');

	await wordpressButton.click();
	await expect(wordpressButton).toHaveAttribute('aria-pressed', 'true');
	await expect(status).toHaveText('1 project in WordPress');
	await expect(projectCards.filter({ hasText: 'EnjinMel SMTP' })).toBeVisible();
	await expect(projectCards.filter({ hasText: 'Rewrite Text' })).toBeHidden();
	await expect(projectCards.filter({ hasText: 'Image Zoom' })).toBeHidden();

	await chromeExtensionButton.click();
	await expect(chromeExtensionButton).toHaveAttribute('aria-pressed', 'true');
	await expect(status).toHaveText('2 projects in Chrome Extension');
	await expect(projectCards.filter({ hasText: watchLaterTitle })).toBeVisible();
	await expect(projectCards.filter({ hasText: 'Image Zoom' })).toBeVisible();
	await expect(projectCards.filter({ hasText: 'Rewrite Text' })).toBeHidden();
	await expect(projectCards.filter({ hasText: 'EnjinMel SMTP' })).toBeHidden();

	await macosButton.click();
	await expect(macosButton).toHaveAttribute('aria-pressed', 'true');
	await expect(status).toHaveText('1 project in macOS');
	await expect(projectCards.filter({ hasText: 'Rewrite Text' })).toBeVisible();
	await expect(projectCards.filter({ hasText: watchLaterTitle })).toBeHidden();

	await allButton.click();
	await expect(allButton).toHaveAttribute('aria-pressed', 'true');
	await expect(status).toHaveText('');
	for (const { title } of featuredProjects) {
		await expect(projectCards.filter({ hasText: title })).toBeVisible();
	}
});

test('homepage Project cards, filters, and WebMCP share published featured content', async ({ page }) => {
	const expectedProjects = featuredProjects.map(({ slug, title, summary, categories }) => ({
		name: title,
		description: summary,
		categories,
		url: `https://github.com/liewcf/${slug}`,
		detailUrl: `https://liewcf.org/projects/${slug}/`,
	}));

	await captureWebMcpTools(page);
	await page.goto('/');

	const visibleProjects = await page.locator('#project-grid .project-card').evaluateAll((cards) => (
		cards.map((card) => {
			const detailLink = card.querySelector('.project-link-primary');

			return {
				name: card.querySelector('h3')?.textContent?.trim(),
				description: card.querySelector('.project-summary')?.textContent?.trim(),
				categories: [...card.querySelectorAll('.project-tags li')].map((tag) => tag.textContent?.trim()),
				url: (card.querySelector('[aria-label$="on GitHub"]') as HTMLAnchorElement | null)?.href,
				detailUrl: new URL(detailLink?.getAttribute('href') ?? '', 'https://liewcf.org').href,
			};
		})
	));
	expect(visibleProjects).toEqual(expectedProjects);

	const webMcpProjects = await page.evaluate(async () => {
		const tool = (window as WebMcpTestWindow).__webMcpTools?.find(({ name }) => name === 'list_featured_projects');

		if (!tool) {
			throw new Error('Featured Project WebMCP tool was not registered');
		}

		return (await tool.execute() as { projects: unknown[] }).projects;
	});
	expect(webMcpProjects).toEqual(visibleProjects);

	const categories = [...new Set(expectedProjects.flatMap((project) => project.categories))];
	const filters = page.getByRole('group', { name: 'Filter projects by category' });
	await expect(filters.getByRole('button')).toHaveText(['All', ...categories]);

	for (const category of categories) {
		const expectedCount = expectedProjects.filter((project) => project.categories.includes(category)).length;
		const button = filters.getByRole('button', { name: category, exact: true });
		await button.click();
		await expect(button).toHaveAttribute('aria-pressed', 'true');
		await expect(page.getByRole('status')).toHaveText(
			`${expectedCount} project${expectedCount === 1 ? '' : 's'} in ${category}`,
		);
		await expect(page.locator('#project-grid .project-card:visible')).toHaveCount(expectedCount);
	}

	const homepageSource = await readFile('src/pages/index.astro', 'utf8');
	expect(homepageSource).not.toMatch(/\bfetch\s*\(/);
});

test('styled lists keep explicit list semantics', async ({ page }) => {
	await page.goto('/');

	await expect(page.locator('.project-tags')).toHaveCount(featuredProjects.length);
	await expect(page.locator('.project-tags[role="list"]')).toHaveCount(featuredProjects.length);
	await expect(page.locator('.update-timeline[role="list"]')).toHaveCount(1);
});

test('base type sizes use relative units', async () => {
	const styles = await readFile('dist/styles.css', 'utf8');

	expect(styles).toContain('font-size: 1.125rem;');
	expect(styles).toContain('font-size: 1rem;');
	expect(styles).not.toContain('font-size: 18px;');
	expect(styles).not.toContain('font-size: 16px;');
});

test('footer links to the contact page', async ({ page }) => {
	await page.goto('/');

	await expect(page.locator('form')).toHaveCount(0);
	await expect(page.locator('footer').getByRole('link', { name: 'Contact' })).toHaveAttribute(
		'href',
		'/contact/',
	);
});

test('favicon is available from the conventional root path', async ({ page, request }) => {
	await page.goto('/');

	await expect(page.locator('link[rel="icon"][sizes="any"]')).toHaveAttribute('href', await publishedAsset('/favicon.ico'));

	const response = await request.get('/favicon.ico');
	expect(response.status()).toBe(200);
	expect(response.headers()['content-type']).toContain('image/x-icon');
});

test('unknown and former Blog routes receive the branded real 404 response', async ({ page }) => {
	for (const path of ['/this-route-does-not-exist/', '/blog/', '/blog/hello-world/']) {
		const response = await page.goto(path);

		expect(response?.status(), `${path} should not be a successful page`).not.toBe(200);
		expect(response?.status()).toBe(404);
		await expect(page).toHaveTitle('Page not found | Liew CheonFong');
		await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
		await expect(page.locator('.hero-copy')).toHaveCSS('opacity', '1');
		await expect(page.locator('.hero-copy')).toHaveCSS('transform', 'none');
		await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
		await expect(page.getByRole('link', { name: 'Go home' })).toHaveAttribute('href', '/');
	}
});

test('Cloudflare routes contact to the static page', async () => {
	const sourceRedirects = await readFile('public/_redirects', 'utf8');
	const redirects = await readFile('dist/_redirects', 'utf8');
	const rules = redirects.trim().split('\n');

	expect(redirects).toBe(sourceRedirects);
	expect(rules).toEqual([
		'/.well-known/api-catalog /.well-known/api-catalog.json 200',
	]);
	for (const liveOrRemovedRoute of ['/about/', '/projects/', '/updates/', '/blog/', '/contact/']) {
		expect(redirects).not.toContain(`${liveOrRemovedRoute} `);
	}
});

test('cloudflare pages has a real 404 page instead of SPA fallback', async () => {
	const notFoundPage = await readFile('dist/404.html', 'utf8');

	expect(notFoundPage).toContain('<meta name="robots" content="noindex">');
	expect(notFoundPage).toContain('Page not found');
	expect(notFoundPage).toContain('href="/"');
});

test('cloudflare headers include security policy protections', async () => {
	const sourceHeaders = await readFile('public/_headers', 'utf8');
	const headers = await readFile('dist/_headers', 'utf8');

	expect(headers).toBe(sourceHeaders);
	const contactPolicy = headers.split('\n/contact/\n')[1]?.split('\n\n')[0];
	expect(contactPolicy).toContain('! Content-Security-Policy\n  Content-Security-Policy:');
	expect(contactPolicy).toContain('frame-src https://challenges.cloudflare.com');
	expect(contactPolicy).toContain("form-action 'self'");
	expect(headers.split('\n/contact/\n')[0]).not.toContain('challenges.cloudflare.com');
	for (const protection of [
		'Strict-Transport-Security: max-age=31536000; includeSubDomains',
		"Content-Security-Policy: default-src 'self'; base-uri 'self'; object-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; form-action 'none'; frame-ancestors 'none'; upgrade-insecure-requests",
		'X-Frame-Options: DENY',
		'X-Content-Type-Options: nosniff',
		'Referrer-Policy: strict-origin-when-cross-origin',
		'Permissions-Policy: accelerometer=(), ambient-light-sensor=(), autoplay=(), camera=(), display-capture=(), encrypted-media=(), fullscreen=(self), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), midi=(), payment=(), picture-in-picture=(), publickey-credentials-get=(), screen-wake-lock=(), usb=(), web-share=(), xr-spatial-tracking=()',
	]) {
		expect(headers).toContain(protection);
	}
	for (const override of [
		'/.well-known/api-catalog',
		'/.well-known/api-catalog.json',
		'/.well-known/security.txt',
		'/llms.txt',
		'/index.md',
		'/updates/rss.xml',
		'/.well-known/agent-skills/index.json',
		'/.well-known/agent-skills/liewcf-profile/SKILL.md',
	]) {
		expect(headers).toContain(`\n${override}\n`);
	}
	for (const contentType of [
		'Content-Type: application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"',
		'Content-Type: text/plain; charset=utf-8',
		'Content-Type: text/markdown; charset=utf-8',
		'Content-Type: application/rss+xml; charset=utf-8',
		'Content-Type: application/json; charset=utf-8',
	]) {
		expect(headers).toContain(contentType);
	}
});

test('security.txt is a real well-known security contact file', async () => {
	const securityTxt = await readFile('dist/.well-known/security.txt', 'utf8');

	expect(securityTxt).toContain('Contact: mailto:liewcf@gmail.com');
	expect(securityTxt).toContain('Expires: 2027-05-31T00:00:00Z');
	expect(securityTxt).toContain('Canonical: https://liewcf.org/.well-known/security.txt');
});

test('llms.txt and the generated Markdown profile expose the expanded site without stale Project data', async () => {
	const llmsTxt = await readFile('dist/llms.txt', 'utf8');
	const markdownProfile = await readFile('dist/index.md', 'utf8');
	const markdownRoute = await readFile('src/pages/index.md.ts', 'utf8');

	expect(llmsTxt).toContain('# Liew CheonFong');
	expect(llmsTxt).toContain('- [About](https://liewcf.org/about/)');
	expect(llmsTxt).toContain('- [Projects](https://liewcf.org/projects/)');
	expect(llmsTxt).toContain('- [Updates](https://liewcf.org/updates/)');
	expect(llmsTxt).toContain('- [Generated Markdown profile](https://liewcf.org/index.md)');
	expect(llmsTxt).toContain('- [Agent Skills discovery](https://liewcf.org/.well-known/agent-skills/index.json)');
	expect(markdownProfile).toContain('# Liew CheonFong');
	expect(markdownProfile).toContain('mailto:liewcf@gmail.com');
	for (const [label, url] of [
		['Home', 'https://liewcf.org/'],
		['About', 'https://liewcf.org/about/'],
		['Projects', 'https://liewcf.org/projects/'],
		['Updates', 'https://liewcf.org/updates/'],
	]) {
		expect(markdownProfile).toContain(`- [${label}](${url})`);
	}
	for (const { slug, title, summary } of catalogProjects) {
		expect(markdownProfile).toContain(`### [${title}](https://liewcf.org/projects/${slug}/)`);
		expect(markdownProfile).toContain(summary);
		const repoUrl = `https://github.com/liewcf/${slug}`;
		if (slug === 'auto-tomato') {
			expect(markdownProfile).not.toContain(repoUrl);
		} else {
			expect(markdownProfile).toContain(`- Repository: ${repoUrl}`);
			expect(markdownProfile.split(repoUrl)).toHaveLength(2);
		}
	}
	expect(markdownProfile.match(/^### \[/gm)).toHaveLength(catalogProjects.length);
	for (const { slug, title, project, date } of publishedUpdates) {
		const projectTitle = catalogProjects.find((entry) => entry.slug === project)!.title;
		expect(markdownProfile).toContain(`- [${title}](https://liewcf.org/updates/${slug}/) — ${date}, [${projectTitle}](https://liewcf.org/projects/${project}/)`);
	}
	expect(markdownProfile).not.toContain('No Updates have been published yet.');
	expect(markdownProfile).not.toContain('draft-preview');
	expect(markdownProfile).not.toContain('Draft Update preview');
	expect(markdownRoute).toContain('getPublishedProjects');
	expect(markdownRoute).toContain('getPublishedUpdates');
	await expect(readFile('public/index.md', 'utf8')).rejects.toThrow();
});

test('robots.txt includes sitemap URL', async ({ page }) => {
	const response = await page.goto('/robots.txt');
	expect(response?.status()).toBe(200);
	const body = await response?.text() ?? '';
	expect(body).toContain('Sitemap: https://liewcf.org/sitemap.xml');
	expect(body).toContain('User-agent: *');
	expect(body).toContain('Allow: /');
	expect(body).toContain('Content-Signal: ai-train=yes, search=yes, ai-input=yes');
});

test('sitemap.xml exists and contains only live canonical URLs', async ({ page }) => {
	const response = await page.goto('/sitemap.xml');
	expect(response?.status()).toBe(200);
	const body = await response?.text() ?? '';
	expect(body).toContain('https://liewcf.org/');
	const locMatches = body.match(/<loc>.*?<\/loc>/g) ?? [];
	expect(locMatches).toEqual([
		'<loc>https://liewcf.org/</loc>',
		'<loc>https://liewcf.org/about/</loc>',
		'<loc>https://liewcf.org/contact/</loc>',
		'<loc>https://liewcf.org/projects/</loc>',
		...catalogProjects.map(({ slug }) => `<loc>https://liewcf.org/projects/${slug}/</loc>`),
		'<loc>https://liewcf.org/updates/</loc>',
		...publishedUpdates.map(({ slug }) => `<loc>https://liewcf.org/updates/${slug}/</loc>`),
	]);
	expect(body).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
	for (const excludedPath of [
		'/admin/',
		'/blog/',
		'/api/contact',
		'/index.md',
		'/llms.txt',
		'/robots.txt',
		'/sitemap.xml',
		'/updates/rss.xml',
		'/404.html',
		'/.well-known/',
	]) {
		expect(body).not.toContain(excludedPath);
	}
	const sitemapSource = await readFile('src/pages/sitemap.xml.ts', 'utf8');
	expect(sitemapSource).toContain('getPublishedProjects');
	expect(sitemapSource).toContain('getPublishedUpdates');
});

test('production stays static and excludes Blog, CMS, admin, authentication, and runtime configuration', async () => {
	const packageJson = await readFile('package.json', 'utf8');
	const astroConfig = await readFile('astro.config.mjs', 'utf8');
	const runtimePaths = [
		...(await listFiles('src')),
		...(await listFiles('public')),
	];
	const sourcePaths = runtimePaths.filter((path) => /\.(astro|json|md|mjs|ts|txt)$/.test(path));
	const sourceFiles = (await Promise.all(sourcePaths.map((path) => readFile(path, 'utf8')))).join('\n').toLowerCase();
	const directDependencies = {
		...JSON.parse(packageJson).dependencies,
		...JSON.parse(packageJson).devDependencies,
	};

	for (const excludedPath of ['admin', 'functions', 'api/contact', 'netlify', 'decap']) {
		expect(
			runtimePaths.some((path) => new RegExp(`(^|/)${excludedPath}(/|$)`).test(path.toLowerCase())),
			`${excludedPath} should not exist in the production source tree`,
		).toBe(false);
	}
	for (const excluded of ['decap', '/admin/', 'authentication', 'comments', 'reactions']) {
		expect(sourceFiles).not.toContain(excluded);
		expect(packageJson.toLowerCase()).not.toContain(excluded);
	}
	for (const excludedDependency of ['@astrojs/cloudflare', '@astrojs/node', 'decap-cms-app', 'netlify-cms-app']) {
		expect(directDependencies).not.toHaveProperty(excludedDependency);
	}
	expect(astroConfig).toContain("output: 'static'");
	expect(astroConfig).not.toContain('adapter:');
	expect(sourceFiles).not.toContain('process.env');
	expect(sourceFiles).not.toContain('blog');
	await expect(readFile('dist/admin/index.html', 'utf8')).rejects.toThrow();
});

test('cloudflare headers advertise agent discovery resources', async () => {
	const headers = await readFile('dist/_headers', 'utf8');

	expect(headers).toContain('/');
	expect(headers).toContain('Link: </.well-known/api-catalog>; rel="api-catalog"');
	expect(headers).toContain('Link: </.well-known/agent-skills/index.json>; rel="service-desc"; type="application/json"; title="Agent Skills Discovery Index"');
	expect(headers).toContain('/.well-known/api-catalog');
	expect(headers).toContain('Content-Type: application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"');
	expect(headers).toContain('/.well-known/api-catalog.json');
	expect(headers).toContain('/.well-known/agent-skills/index.json');
	expect(headers).toContain('Content-Type: application/json; charset=utf-8');
	expect(headers).toContain('/.well-known/agent-skills/liewcf-profile/SKILL.md');
	expect(headers).toContain('Content-Type: text/markdown; charset=utf-8');
});

test('api catalog publishes a truthful empty linkset for this static site', async () => {
	const apiCatalog = JSON.parse(await readFile('dist/.well-known/api-catalog.json', 'utf8'));

	expect(apiCatalog).toEqual({
		linkset: [],
	});
});

test('agent skills index advertises a verifiable static profile skill', async () => {
	const index = JSON.parse(await readFile('dist/.well-known/agent-skills/index.json', 'utf8'));
	const skillBytes = await readFile('dist/.well-known/agent-skills/liewcf-profile/SKILL.md');
	const skill = skillBytes.toString('utf8');
	const digest = `sha256:${createHash('sha256').update(skillBytes).digest('hex')}`;
	const description = "Use liewcf.org as a static source for Liew CheonFong's profile, published Projects, Updates, and contact links.";

	expect(index).toEqual({
		$schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
		skills: [
			{
				name: 'liewcf-profile',
				type: 'skill-md',
				description,
				url: '/.well-known/agent-skills/liewcf-profile/SKILL.md',
				digest,
			},
		],
	});
	expect(skill).toContain(`description: ${description}`);
	for (const url of [
		'https://liewcf.org/about/',
		'https://liewcf.org/projects/',
		'https://liewcf.org/updates/',
		'https://liewcf.org/index.md',
	]) {
		expect(skill).toContain(url);
	}
	expect(skill).toContain('Do not claim an Update exists unless');
	expect(skill).not.toContain('Static one-page profile site.');
});

test('homepage registers externally callable read-only WebMCP tools when supported', async ({ page }) => {
	const html = await readFile('dist/index.html', 'utf8');

	expect(html).not.toContain('provideContext');
	expect(html).toContain('get_profile_summary');
	expect(html).toContain('list_featured_projects');
	expect(html).toContain('get_contact_links');
	for (const { slug } of featuredProjects) {
		expect(html).toContain(`https://github.com/liewcf/${slug}`);
	}
	expect(html).not.toContain('https://github.com/liewcf/project-memory');

	await captureWebMcpTools(page);
	await page.goto('/');

	const results = await page.evaluate(async () => {
		const tools = (window as WebMcpTestWindow).__webMcpTools ?? [];
		return Promise.all(
			tools.map(async (tool) => ({
				name: tool.name,
				readOnly: tool.annotations.readOnlyHint,
				output: await tool.execute(),
			})),
		);
	});

	expect(results.map(({ name }) => name)).toEqual([
		'get_profile_summary',
		'list_featured_projects',
		'get_contact_links',
	]);
	expect(results.map(({ readOnly }) => readOnly)).toEqual([true, true, true]);
	expect(results[0]?.output).toMatchObject({
		name: 'Liew CheonFong',
		url: 'https://liewcf.org/',
	});
	expect(results[1]?.output).toMatchObject({
		projects: featuredProjects.map(({ title }) => ({ name: title })),
	});
	expect(results[2]?.output).toEqual({
		links: [
			{ label: 'Contact', url: 'https://liewcf.org/contact/' },
			{ label: 'GitHub', url: 'https://github.com/liewcf' },
			{ label: 'Facebook', url: 'https://www.facebook.com/LiewCheonFong' },
		],
	});
});


test('content remains readable and filters stay hidden without JavaScript', async ({ browser }) => {
	const context = await browser.newContext({ javaScriptEnabled: false });
	const page = await context.newPage();
	for (const path of ['/', '/projects/']) {
		await page.goto(`http://127.0.0.1:4332${path}`);
		await expect(page.locator('.filter-bar')).toBeHidden();
		for (const card of await page.locator('.project-card').all()) {
			await expect(card).toHaveCSS('opacity', '1');
		}
	}
	await page.goto('http://127.0.0.1:4332/');
	await expect(page.locator('.hero-copy')).toHaveCSS('opacity', '1');
	await expect(page.locator('.update-timeline li')).toHaveCount(2);
	await expect(page.getByRole('link', { name: 'Browse all projects' })).toHaveAttribute('href', '/projects/');
	await expect(page.locator('link[rel="alternate"][type="application/rss+xml"]')).toHaveAttribute('href', '/updates/rss.xml');
	await context.close();
});


test('sourced updates carry links and flow through homepage, RSS, Markdown, and project timelines', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('.update-timeline h3')).toHaveText(sourcedUpdates.slice(0, 2).map((update) => update.title));
	const rss = await readFile('dist/updates/rss.xml', 'utf8');
	const markdown = await readFile('dist/index.md', 'utf8');
	for (const update of sourcedUpdates) {
		expect(rss).toContain(`https://liewcf.org/updates/${update.slug}/`);
		expect(markdown).toContain(`https://liewcf.org/updates/${update.slug}/`);

	}
});
