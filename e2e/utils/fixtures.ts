import { expect, test as base } from '@playwright/test';

// Requested by the page in a production build (root.tsx). Aborted, so a test run never reaches GA.
const KNOWN_EXTERNAL_HOSTS = ['www.googletagmanager.com'];

/**
 * Every test gets a page that can only talk to the local app: every other request is aborted.
 * A request to a host that isn't known fails the test, so a new third party can't slip in unnoticed.
 */
export const test = base.extend<{ blockExternalRequests: void }>({
	blockExternalRequests: [
		async ({ page, baseURL }, use) => {
			if (baseURL === undefined) {
				throw new Error('baseURL must be set in playwright.config.ts');
			}

			const localOrigin = new URL(baseURL).origin;
			const unexpectedRequests: string[] = [];

			await page.route('**/*', (route) => {
				const url = new URL(route.request().url());

				if (url.origin === localOrigin || url.protocol === 'data:') {
					return route.continue();
				}

				if (!KNOWN_EXTERNAL_HOSTS.includes(url.hostname)) {
					unexpectedRequests.push(url.href);
				}

				return route.abort();
			});

			await use();

			expect(unexpectedRequests, 'requests to unexpected external hosts').toEqual([]);
		},
		{ auto: true }
	]
});

export { expect };
