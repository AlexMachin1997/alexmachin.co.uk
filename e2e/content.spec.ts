import { profile } from '../app/profile';

import { expectedFooterYear, expectedYearsOfExperience } from './dates';
import { expect, test } from './fixtures';

// Project links live with the page content in the route, not in profile (decided 2026-12-16)
const PROJECT_LINKS = [
	{ name: 'React repository', href: 'https://github.com/AlexMachin1997/TheOpenMovieDB-React-Example' },
	{ name: 'GraphQL repository', href: 'https://github.com/AlexMachin1997/TheOpenMovieDB-GraphQL-Example' },
	{ name: 'React repository', href: 'https://github.com/AlexMachin1997/Shopping-List-Assistant-With-Expo' }
];

test.beforeEach(async ({ page }) => {
	await page.goto('/');
});

test('the page title and main heading come from the profile', async ({ page }) => {
	await expect(page).toHaveTitle(profile.title);
	await expect(page.getByRole('heading', { level: 1 })).toHaveText(profile.name);
	await expect(page.getByText(profile.jobTitle, { exact: true })).toBeVisible();
});

test('each section has its heading', async ({ page }) => {
	for (const heading of ['About Me', 'Projects', 'Contact']) {
		await expect(page.getByRole('heading', { level: 2, name: heading })).toBeVisible();
	}
});

test('years of experience match today', async ({ page }) => {
	const years = expectedYearsOfExperience(new Date());

	await expect(page.locator('#About')).toContainText(`with ${years}+ years' experience`);
});

test('the footer shows the current year', async ({ page }) => {
	const year = expectedFooterYear(new Date());

	await expect(page.locator('footer')).toContainText(`© ${profile.name} ${year}`);
});

test('the footer links to GitHub and LinkedIn', async ({ page }) => {
	const footer = page.locator('footer');

	await expect(footer.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', profile.links.github);
	await expect(footer.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', profile.links.linkedin);
});

test('the contact section links to LinkedIn', async ({ page }) => {
	await expect(
		page.locator('#Contact').getByRole('link', { name: 'Message me on LinkedIn' })
	).toHaveAttribute('href', profile.links.linkedin);
});

test('each project links to its repository', async ({ page }) => {
	const links = page.locator('#Projects').getByRole('link');

	await expect(links).toHaveCount(PROJECT_LINKS.length);

	for (const [index, { name, href }] of PROJECT_LINKS.entries()) {
		await expect(links.nth(index)).toHaveAccessibleName(name);
		await expect(links.nth(index)).toHaveAttribute('href', href);
	}
});
