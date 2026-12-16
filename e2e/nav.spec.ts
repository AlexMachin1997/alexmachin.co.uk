import { NAV_SECTIONS, NAV_WIDTHS } from './utils/data';
import { expect, test } from './utils/fixtures';
import { headingPosition, waitForHydration } from './utils/nav';

for (const width of NAV_WIDTHS) {
	test.describe(`nav at ${width}px`, () => {
		test.use({ viewport: { width, height: 800 } });

		test.beforeEach(async ({ page }) => {
			await page.goto('/');
			await waitForHydration(page);
		});

		for (const { link, id } of NAV_SECTIONS) {
			test(`${link} scrolls its section into view below the nav, without a #hash`, async ({
				page
			}) => {
				// Start from the far end of the page, so every link has to move it
				await page.evaluate(
					(startAtBottom) => window.scrollTo(0, startAtBottom ? document.body.scrollHeight : 0),
					id === 'About'
				);

				await page
					.getByRole('navigation', { name: 'Main' })
					.getByRole('link', { name: link, exact: true })
					.click();

				const position = await headingPosition(page, id);
				expect(position.headingTop).toBeGreaterThanOrEqual(position.navBottom);
				expect(position.headingBottom).toBeLessThanOrEqual(position.viewportHeight);

				expect(new URL(page.url()).hash).toBe('');
			});
		}

		test('the name in the nav scrolls back to About, without a #hash', async ({ page }) => {
			await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

			await page
				.getByRole('navigation', { name: 'Main' })
				.getByRole('link', { name: 'Alex Machin' })
				.click();

			const position = await headingPosition(page, 'About');
			expect(position.headingTop).toBeGreaterThanOrEqual(position.navBottom);
			expect(new URL(page.url()).hash).toBe('');
		});
	});
}
