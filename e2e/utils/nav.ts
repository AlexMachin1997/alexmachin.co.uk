import type { Page } from '@playwright/test';

/**
 * Wait until React has hydrated the nav. Clicking earlier triggers the browser's own anchor jump,
 * which adds a #hash and would fail the test for the wrong reason. React (17 now, and the version
 * TanStack Start uses) attaches a __reactProps$… key to each element it hydrates.
 */
export const waitForHydration = async (page: Page) => {
	await page.waitForFunction(() => {
		const link = document.querySelector('nav a');
		return link !== null && Object.keys(link).some((key) => key.startsWith('__reactProps'));
	});
};

// Where a section's heading sits relative to the fixed nav and the viewport
export const headingPosition = async (page: Page, sectionId: string) =>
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
