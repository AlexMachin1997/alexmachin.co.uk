import { profile } from '../src/profile';

import { expectedFooterYear, expectedYearsOfExperience } from './utils/dates';
import { expect, test } from './utils/fixtures';

// The page is prerendered with the build date's values. A visitor on a later date must see their
// own, and hydrating over the build-date HTML must not raise a hydration error (spec 05 AC4).
test('a visitor after the build sees values for their own date', async ({ page, baseURL }) => {
	// 1 September five years on: past August, so both values differ from the ones built today
	const visitorDate = new Date(new Date().getFullYear() + 5, 8, 1);
	const consoleProblems: string[] = [];

	page.on('console', (message) => {
		// Requests to other hosts (Google Analytics in a build that has it) are aborted by the fixture
		const { url } = message.location();
		const fromElsewhere = url !== '' && baseURL !== undefined && !url.startsWith(baseURL);

		if (!fromElsewhere && (message.type() === 'error' || message.type() === 'warning')) {
			consoleProblems.push(message.text());
		}
	});
	page.on('pageerror', (error) => consoleProblems.push(error.message));

	await page.clock.setFixedTime(visitorDate);
	await page.goto('/');

	await expect(page.locator('#About')).toContainText(
		`with ${expectedYearsOfExperience(visitorDate)}+ years' experience`
	);
	await expect(page.locator('footer')).toContainText(
		`© ${profile.name} ${expectedFooterYear(visitorDate)}`
	);
	expect(consoleProblems).toEqual([]);
});
