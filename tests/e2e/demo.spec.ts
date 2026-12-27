import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test.use({ launchOptions: { chromiumSandbox: true, args: process.platform === 'darwin' ? ['--enable-gpu', '--use-angle=metal'] : [] } });

const update = '/updates/simready-glb-tools-first-light/';
const demo = '/demos/first-light/';

test('First Light loads only on request and plays under simulated Pages headers', async ({ page }) => {
	const headers = await readFile('dist/_headers', 'utf8');
	const policy = headers.split('\n/demos/first-light/*\n')[1];
	expect(policy).toContain('! X-Frame-Options\n  X-Frame-Options: SAMEORIGIN');
	expect(policy).toContain("frame-ancestors 'self'");
	const requests: string[] = [];
	page.on('request', request => {
		if (request.url().includes(demo)) requests.push(request.url());
	});
	// Astro preview does not apply Pages headers.
	await page.route('**/demos/first-light/**', async route => {
		const response = await route.fetch();
		await route.fulfill({ response, headers: {
			...response.headers(),
			'content-security-policy': policy.match(/  Content-Security-Policy: (.+)/)![1],
			'x-frame-options': 'SAMEORIGIN',
		} });
	});
	await page.goto(update);
	const play = page.getByRole('button', { name: 'Play demo — First Light' });
	await expect(play).toBeVisible();
	expect(requests).toEqual([]);
	await play.press('Enter');
	const player = page.frameLocator('demo-player iframe');
	await expect(player.locator('#play')).toHaveAttribute('aria-label', 'Pause', { timeout: 20000 });
	await expect.poll(() => player.locator('#time').inputValue()).not.toBe('0');
	await player.locator('#play').click();
	await expect(player.locator('#play')).toHaveAttribute('aria-label', 'Play');
	const time = player.locator('#time');
	const paused = Number(await time.inputValue());
	await time.press('ArrowRight');
	expect(Number(await time.inputValue())).toBeGreaterThan(paused);
	// Check all controls before a denied fullscreen request can hide its button.
	for (const width of [390, 320]) {
		await page.setViewportSize({ width, height: 844 });
		await page.locator('demo-player iframe').scrollIntoViewIfNeeded();
		await expect(player.locator('#play')).toBeInViewport();
		const bounds = await page.locator('demo-player').boundingBox();
		expect((await player.locator('canvas').boundingBox())!.width).toBeGreaterThanOrEqual(bounds!.width - 1);
		expect(await player.locator('html').evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
	}
	await page.setViewportSize({ width: 1280, height: 720 });
	const fullscreen = player.locator('#fullscreen');
	if (await fullscreen.isVisible()) {
		await fullscreen.evaluate((el: HTMLElement) => el.ownerDocument.addEventListener('fullscreenerror', () => {
			el.dataset.denied = 'true';
		}, { once: true }));
		await fullscreen.click();
		await expect.poll(() => fullscreen.evaluate((el: HTMLElement) =>
			!!el.ownerDocument.fullscreenElement || (el.hidden && el.dataset.denied === 'true')
		)).toBe(true);
		if (await fullscreen.isVisible()) {
			await fullscreen.click();
			await expect(page.locator('iframe:fullscreen')).toHaveCount(0);
		}
	}
	await player.locator('#loop').click();
	await expect(player.locator('#loop')).toHaveAttribute('aria-pressed', 'true');
	await player.locator('#credits').click();
	await expect(player.getByRole('dialog')).toBeVisible();
	await expect(player.locator('#models a')).toHaveCount(10);
	await player.getByRole('button', { name: 'Close credits' }).click();
});

test('a failed model restores the poster and retry button', async ({ page }) => {
	await page.route('**/models/kettle.glb', route => route.abort());
	await page.goto(update);
	await page.locator('demo-player button').click();
	await expect(page.locator('demo-player [role=status]')).toContainText('unavailable', { timeout: 15000 });
	await expect(page.locator('demo-player iframe')).toHaveCount(0);
	await expect(page.locator('demo-player img')).toBeVisible();
	await expect(page.locator('demo-player button')).toBeEnabled();
});

test('without JavaScript the poster links to the offline instructions', async ({ browser }) => {
	const page = await browser.newPage({ javaScriptEnabled: false });
	try {
		await page.goto(update);
		await expect(page.locator('demo-player a')).toHaveAttribute('href', /README.md#run-the-threejs-demo$/);
		await expect(page.locator('demo-player img')).toBeVisible();
		await expect(page.locator('demo-player iframe')).toHaveCount(0);
	} finally {
		await page.close();
	}
});

test('a second static demo loads independently without a custom ready event', async ({ page }) => {
	await page.route('**/demos/example/', route => route.fulfill({
		contentType: 'text/html', body: '<button>Try example</button>',
	}));
	await page.route('**/updates/simready-glb-tools-first-light/', async route => {
		const response = await route.fetch();
		const body = (await response.text()).replace('</demo-player>', `</demo-player>
			<demo-player src="/demos/example/" title="Example"><a href="/projects/">Example</a></demo-player>`);
		await route.fulfill({ response, body });
	});
	await page.goto(update);
	await page.getByRole('button', { name: 'Play demo — Example' }).click();
	await expect(page.frameLocator('iframe[title="Example"]').getByRole('button')).toBeVisible();
	await expect(page.getByRole('button', { name: 'Play demo — First Light' })).toBeVisible();
	await expect(page.locator('iframe')).toHaveCount(1);
});

test('SimReady project plays First Light on demand and keeps its Update link', async ({ page }) => {
	const requests: string[] = [];
	page.on('request', request => {
		if (request.url().includes(demo)) requests.push(request.url());
	});
	await page.goto('/projects/simready-glb-tools/');
	const player = page.locator('.case-study-content demo-player');
	await expect(player.getByRole('button', { name: 'Play demo — First Light' })).toBeVisible();
	await expect(page.locator('.update-timeline a').first()).toHaveAttribute('href', update);
	expect(requests).toEqual([]);
	await player.scrollIntoViewIfNeeded();
	const poster = await player.boundingBox();
	const image = await player.locator('img').boundingBox();
	await player.getByRole('button').click();
	const frame = player.frameLocator('iframe');
	await expect(frame.getByRole('button', { name: 'Pause' })).toBeVisible({ timeout: 20000 });
	await expect.poll(() => frame.locator('#time').inputValue()).not.toBe('0');
	await frame.locator('#play').click();
	const canvas = await frame.locator('canvas').boundingBox();
	expect(Math.abs(canvas!.width - image!.width)).toBeLessThan(1);
	expect(Math.abs(canvas!.height - image!.height)).toBeLessThan(1);
	expect(Math.abs(canvas!.y - image!.y)).toBeLessThan(1);
	expect((await player.boundingBox())!.height).toBeCloseTo(poster!.height, 0);
});

test('the poster stays in place while the first frame loads', async ({ page }) => {
	await page.route('**/models/kettle.glb', async route => {
		const poster = page.locator('demo-player img');
		await expect(poster).toBeVisible();
		await expect(page.locator('demo-player button')).toHaveCSS('opacity', '1');
		await expect(page.locator('demo-player iframe')).toHaveAttribute('inert', '');
		await route.continue();
	});
	await page.goto(update);
	const player = page.locator('demo-player');
	await player.scrollIntoViewIfNeeded();
	const height = (await player.boundingBox())!.height;
	await player.getByRole('button').click();
	await expect(player.locator('button')).toHaveCSS('opacity', '0', { timeout: 20000 });
	expect((await player.boundingBox())!.height).toBeCloseTo(height, 0);
	await expect(player.locator('iframe')).not.toHaveAttribute('inert', '');
});
