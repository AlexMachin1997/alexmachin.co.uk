import type { DateDrivenValues } from './dateDrivenValues.types';

// My first web development job started in August 2019
const startedWebDevelopment = new Date(2019, 7, 1);

// Whole years since August 2019 (Dec 2026 = 7, Aug 2027 = 8), and the year for the footer
export const getDateDrivenValues = (today: Date): DateDrivenValues => ({
	yearsSinceIStartedWebDevelopment:
		today.getFullYear() -
		startedWebDevelopment.getFullYear() -
		(today.getMonth() < startedWebDevelopment.getMonth() ? 1 : 0),
	currentYear: today.getFullYear()
});
