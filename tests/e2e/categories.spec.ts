import { expect, test } from '@playwright/test';

test('filtering preserves exact category labels and distinguishes the All control', async ({ page }) => {
	for (const path of ['/', '/projects/']) {
		await page.route(`**${path}`, async (route) => {
			const response = await route.fetch();
			// Exercise allowed labels absent from the current catalog with its real markup and handlers.
			const html = (await response.text()).replaceAll('Chrome Extension', 'A,B')
				.replaceAll('WordPress', 'all').replaceAll('Developer Tool', ' spaced ');
			await route.fulfill({ response, body: html });
		});
		await page.goto(path);
		const buttons = page.locator('.filter-btn');
		const cards = page.locator('.project-card');
		const labels = await cards.evaluateAll((nodes) => nodes.map((card) =>
			Array.from(card.querySelectorAll('.project-tags li'), (tag) => tag.textContent)));
		for (const category of ['A,B', 'all', ' spaced ']) {
			const button = buttons.and(page.locator(`[data-filter="${category}"]:not([data-filter-all])`));
			await button.click();
			await expect(button).toHaveAttribute('aria-pressed', 'true');
			await expect(page.locator('.filter-btn[aria-pressed="true"]')).toHaveCount(1);
			const expected = labels.map((tags) => tags.includes(category));
			expect(expected).toContain(true);
			expect(expected).toContain(false);
			expect(await cards.evaluateAll((nodes) => nodes.map((card) => !card.hasAttribute('hidden')))).toEqual(expected);
			const count = expected.filter(Boolean).length;
			await expect(page.locator('.filter-status')).toHaveJSProperty('textContent', `${count} project${count === 1 ? '' : 's'} in ${category}`);
		}
		await page.locator('[data-filter-all]').click();
		await expect(page.locator('.project-card[hidden]')).toHaveCount(0);
		await expect(page.locator('.filter-status')).toBeEmpty();
		await page.unroute(`**${path}`);
	}
});
