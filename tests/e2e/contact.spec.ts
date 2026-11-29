import { expect, test } from '@playwright/test';

test('contact offers direct email when the Worker is unavailable', async ({ page }) => {
	await page.route('**/api/contact', (route) => route.fulfill({ status: 503, json: {} }));
	await page.goto('/contact/');
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('Get in touch');
	await expect(page.getByRole('link', { name: 'liewcf@gmail.com' })).toHaveAttribute('href', 'mailto:liewcf@gmail.com');
	await expect(page.getByRole('button', { name: 'Send message' })).toHaveAccessibleDescription(/form is unavailable/i);
	await expect(page.getByRole('button', { name: 'Send message' })).toBeDisabled();
});

test('explains an unavailable verification widget', async ({ page }) => {
	const errors: string[] = [];
	page.on('pageerror', (error) => errors.push(error.message));
	await page.route('**/api/contact', (route) => route.fulfill({ json: { siteKey: 'fixture' } }));
	await page.route('https://challenges.cloudflare.com/**', (route) => route.fulfill({
		contentType: 'application/javascript', body: '/* Widget API unavailable */',
	}));
	await page.goto('/contact/');
	const send = page.getByRole('button', { name: 'Send message' });
	await expect(send).toBeDisabled();
	await expect(send).toHaveAccessibleDescription(/unavailable.*email/i);
	await expect(page.getByText('Both fields are required.')).toBeVisible();
	expect(errors).toEqual([]);
});

test('requires a current verification token without showing spam-check messages', async ({ page }) => {
	await page.route('**/api/contact', (route) => route.fulfill({ json: { siteKey: 'fixture' } }));
	await page.route('https://challenges.cloudflare.com/**', (route) => route.fulfill({
		contentType: 'application/javascript',
		body: `window.turnstile = { render(selector, options) {
			window.addEventListener('test-verified', () => options.callback('token'));
			window.addEventListener('test-expired', options['expired-callback']);
			document.querySelector(selector).dataset.ready = 'true';
			return 'fixture';
		} };`,
	}));
	await page.goto('/contact/');
	await expect(page.locator('#contact-check')).toHaveAttribute('data-ready', 'true');
	const send = page.getByRole('button', { name: 'Send message' });
	await expect(send).toBeDisabled();
	await expect(page.getByText(/spam check/i)).toHaveCount(0);
	for (const event of ['test-verified', 'test-expired', 'test-verified']) {
		await page.evaluate((name) => window.dispatchEvent(new Event(name)), event);
		if (event === 'test-expired') {
			await expect(send).toBeDisabled();
		} else {
			await expect(send).toBeEnabled();
		}
		await expect(page.getByText(/spam check/i)).toHaveCount(0);
		await expect(send).toHaveAccessibleDescription('');
	}
});

test('preserves a failed message, gets a new token, and clears an accepted message', async ({ page }) => {
	let submissions = 0;
	await page.route('https://challenges.cloudflare.com/**', (route) => route.fulfill({
		contentType: 'application/javascript',
		body: `let options;
			window.turnstile = {
				render(selector, settings) { options = settings; options.callback('first'); return 'local'; },
				reset() { options.callback('second'); }
			};`,
	}));
	await page.route('**/api/contact', async (route) => {
		if (route.request().method() === 'GET') return route.fulfill({ json: { siteKey: 'fixture' } });
		submissions++;
		expect(route.request().postDataJSON()).toEqual({
			email: 'visitor@example.org', message: 'Hello', token: submissions === 1 ? 'first' : 'second',
		});
		await route.fulfill(submissions === 1
			? { status: 503, json: { error: 'Please try again.' } }
			: { json: { accepted: true } });
	});
	await page.goto('/contact/');
	const email = page.getByLabel('Your email');
	await page.getByLabel('Message', { exact: true }).fill('Hello');
	const send = page.getByRole('button', { name: 'Send message' });
	for (const address of ['asdf@asdf', 'first.last@example', 'missing-at-sign']) {
		await email.fill(address);
		await send.click();
		await expect(email).toBeFocused();
		await expect(email).toHaveJSProperty('validationMessage', 'Please enter a valid email address.');
		expect(submissions).toBe(0);
	}
	await email.fill('visitor@example.org');
	await expect(email).toHaveJSProperty('validationMessage', '');
	await send.click();
	await expect(page.locator('#send-status[role="status"]')).toHaveText('Please try again.');
	await expect(page.getByLabel('Message', { exact: true })).toHaveValue('Hello');
	await send.click();
	await expect(page.getByRole('heading', { name: 'Thanks for getting in touch!' })).toBeFocused();
	await expect(page.getByText('Your message is on its way to me.')).toBeVisible();
	await expect(send).toBeHidden();
	await page.getByRole('link', { name: 'Write another message' }).click();
	await expect(page.getByLabel('Your email')).toBeEmpty();
	await expect(page.getByLabel('Message', { exact: true })).toBeEmpty();
	await expect(send).toBeEnabled();
	expect(submissions).toBe(2);
});
