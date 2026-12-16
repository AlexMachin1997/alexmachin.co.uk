// Page data the tests check against that isn't in app/profile.ts

// Project links live with the page content in the route, not in profile (decided 2026-12-16)
export const PROJECT_LINKS = [
	{
		name: 'React repository',
		href: 'https://github.com/AlexMachin1997/TheOpenMovieDB-React-Example'
	},
	{
		name: 'GraphQL repository',
		href: 'https://github.com/AlexMachin1997/TheOpenMovieDB-GraphQL-Example'
	},
	{
		name: 'React repository',
		href: 'https://github.com/AlexMachin1997/Shopping-List-Assistant-With-Expo'
	}
];

// Nav link text and the id of the section it scrolls to
export const NAV_SECTIONS = [
	{ link: 'About', id: 'About' },
	{ link: 'Projects', id: 'Projects' },
	{ link: 'Contact', id: 'Contact' }
];

export const NAV_WIDTHS = [375, 1280];

export const SCREENSHOT_WIDTHS = [375, 768, 1280];

export const SCREENSHOT_REGIONS = [
	{ name: 'nav', selector: 'nav' },
	{ name: 'about', selector: '#About' },
	{ name: 'projects', selector: '#Projects' },
	{ name: 'contact', selector: '#Contact' },
	{ name: 'footer', selector: 'footer' }
];
