import { expect, test } from './fixtures';

test('the home page is served by the local production build', async ({ page }) => {
	const response = await page.goto('/');

	expect(response?.status()).toBe(200);
});
