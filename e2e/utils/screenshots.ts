import path from 'node:path';

import { expect } from '@playwright/test';
import type { Page } from '@playwright/test';

import { expectedFooterYear, expectedYearsOfExperience } from './dates';

// What the date-driven values are frozen to in every screenshot
const FROZEN_YEARS = '7';
const FROZEN_YEAR = '2026';

// The nav is fixed, so it would sit over the top of whichever section is being captured
export const HIDE_FIXED_NAV = path.join(import.meta.dirname, 'hide-fixed-nav.css');

/**
 * Swap just the two date-driven numbers for fixed values, so the baselines never go stale and the
 * rest of their paragraphs is still compared. The content tests check the real values. Each number
 * is its own text node, because React renders each {expression} as a separate text piece.
 */
export const freezeDateDrivenText = async (page: Page) => {
	const today = new Date();

	const replaced = await page.evaluate(
		({ years, year, frozenYears, frozenYear }) => {
			const replaceTextNode = (
				root: Element | null,
				find: string,
				nextStartsWith: string | null,
				value: string
			) => {
				if (root === null) {
					return false;
				}

				// Text nodes only: React separates adjacent text pieces with <!-- --> comments
				const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
				const textNodes: Node[] = [];

				for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
					if (node.textContent?.trim() !== '') {
						textNodes.push(node);
					}
				}

				const match = textNodes.find(
					(node, index) =>
						node.textContent === find &&
						(nextStartsWith === null ||
							(textNodes[index + 1]?.textContent ?? '').startsWith(nextStartsWith))
				);

				if (match === undefined) {
					return false;
				}

				match.textContent = value;
				return true;
			};

			return {
				years: replaceTextNode(document.querySelector('#About'), years, '+ years', frozenYears),
				year: replaceTextNode(document.querySelector('footer'), year, null, frozenYear)
			};
		},
		{
			years: String(expectedYearsOfExperience(today)),
			year: String(expectedFooterYear(today)),
			frozenYears: FROZEN_YEARS,
			frozenYear: FROZEN_YEAR
		}
	);

	// If the markup changes and a value isn't found, fail here rather than with a confusing pixel diff
	expect(replaced, 'date-driven text nodes found and frozen').toEqual({ years: true, year: true });
};
