/**
 * The two values on the page that depend on today's date, worked out with the same rules as the
 * home route's loader. Written again here rather than imported: the loader is Remix code that the
 * migration replaces, and the suite has to outlive it.
 */

// First web development job: August 2019 (month is 0-based)
const STARTED_YEAR = 2019;
const STARTED_MONTH = 7;

// Whole years since August 2019, e.g. Dec 2026 = 7, Jul 2027 = 7, Aug 2027 = 8
export const expectedYearsOfExperience = (today: Date): number =>
	today.getFullYear() - STARTED_YEAR - (today.getMonth() < STARTED_MONTH ? 1 : 0);

export const expectedFooterYear = (today: Date): number => today.getFullYear();
