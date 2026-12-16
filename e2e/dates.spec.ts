import { expect, test } from '@playwright/test';

import { expectedFooterYear, expectedYearsOfExperience } from './utils/dates';

// The date rules on their own, around the days the values change (spec AC5)
test.describe('date-driven values', () => {
	test('years of experience go up on 1 August, not 1 January', () => {
		expect(expectedYearsOfExperience(new Date(2026, 6, 31))).toBe(6);
		expect(expectedYearsOfExperience(new Date(2026, 7, 1))).toBe(7);
		expect(expectedYearsOfExperience(new Date(2026, 11, 31))).toBe(7);
		expect(expectedYearsOfExperience(new Date(2027, 0, 1))).toBe(7);
	});

	test('the footer year changes on 1 January', () => {
		expect(expectedFooterYear(new Date(2026, 11, 31))).toBe(2026);
		expect(expectedFooterYear(new Date(2027, 0, 1))).toBe(2027);
	});
});
