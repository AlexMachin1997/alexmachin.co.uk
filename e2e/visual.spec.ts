import { SCREENSHOT_REGIONS, SCREENSHOT_WIDTHS } from './utils/data';
import { expect, test } from './utils/fixtures';
import { freezeDateDrivenText, HIDE_FIXED_NAV } from './utils/screenshots';

for (const width of SCREENSHOT_WIDTHS) {
	test.describe(`screenshots at ${width}px`, () => {
		test.use({ viewport: { width, height: 800 } });

		test.beforeEach(async ({ page }) => {
			await page.goto('/');
			await page.evaluate(() => document.fonts.ready);
			await freezeDateDrivenText(page);
		});

		for (const { name, selector } of SCREENSHOT_REGIONS) {
			test(name, async ({ page }) => {
				await expect(page.locator(selector)).toHaveScreenshot(`${name}-${width}.png`, {
					stylePath: name === 'nav' ? undefined : HIDE_FIXED_NAV
				});
			});
		}
	});
}
