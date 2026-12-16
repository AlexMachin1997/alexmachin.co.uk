import type { Page } from '@playwright/test';

import { expect, test } from './fixtures';

const SECTIONS = [
	{ link: 'About', id: 'About' },
	{ link: 'Projects', id: 'Projects' },
	{ link: 'Contact', id: 'Contact' }
];

/**
 * Wait until React has hydrated the nav. Clicking earlier triggers the browser's own anchor jump,
 * which adds a #hash and would fail the test for the wrong reason. React (17 now, and the version
 * TanStack Start uses) attaches a __reactProps$… key to each element it hydrates.
 */
const waitForHydration = async (page: Page) => {
	await page.waitForFunction(() => {
		const link = document.querySelector('nav a');
		return link !== null && Object.keys(link).some((key) => key.startsWith('__reactProps'));
	});
};

// Where the heading sits relative to the fixed nav and the viewport after the scroll
const headingPosition = async (page: Page, sectionId: string) =>
	page.evaluate((id) => {
		const nav = document.querySelector('nav');
		const heading = document.querySelector(`#${id} h1, #${id} h2`);

		if (nav === null || heading === null) {
			throw new Error(`nav or #${id} heading not found`);
		}

		const box = heading.getBoundingClientRect();

		return {
			headingTop: box.top,
			headingBottom: box.bottom,
			navBottom: nav.getBoundingClientRect().bottom,
			viewportHeight: window.innerHeight
		};
	}, sectionId);

for (const width of [375, 1280]) {
	test.describe(`nav at ${width}px`, () => {
		test.use({ viewport: { width, height: 800 } });

		test.beforeEach(async ({ page }) => {
			await page.goto('/');
			await waitForHydration(page);
		});

		for (const { link, id } of SECTIONS) {
			test(`${link} scrolls its section into view below the nav, without a #hash`, async ({ page }) => {
				// Start from the far end of the page, so every link has to move it
				await page.evaluate(
					(startAtBottom) => window.scrollTo(0, startAtBottom ? document.body.scrollHeight : 0),
					id === 'About'
				);

				await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: link, exact: true }).click();

				const position = await headingPosition(page, id);
				expect(position.headingTop).toBeGreaterThanOrEqual(position.navBottom);
				expect(position.headingBottom).toBeLessThanOrEqual(position.viewportHeight);

				expect(new URL(page.url()).hash).toBe('');
			});
		}

		test('the name in the nav scrolls back to About, without a #hash', async ({ page }) => {
			await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

			await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Alex Machin' }).click();

			const position = await headingPosition(page, 'About');
			expect(position.headingTop).toBeGreaterThanOrEqual(position.navBottom);
			expect(new URL(page.url()).hash).toBe('');
		});
	});
}
