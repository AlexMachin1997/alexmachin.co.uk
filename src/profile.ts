/**
 * Single source of truth for Alex's details. The page content, the meta/share tags and the
 * structured data (JSON-LD) in routes/__root.tsx all read from here, so a change only happens once.
 */

const siteOrigin = 'https://www.alexmachin.co.uk';

const name = 'Alex Machin';
const jobTitle = 'Front-End Engineer';
const location = { locality: 'Sheffield', countryCode: 'GB' };

export const profile = {
	name,
	jobTitle,
	location,
	siteOrigin,
	siteUrl: `${siteOrigin}/`,

	// Search result title and the short description used by search engines and share previews
	title: `${name} | ${jobTitle} in ${location.locality}`,
	description: `${name} is a front-end engineer in ${location.locality}, building fast, accessible web and mobile interfaces with React and TypeScript.`,

	// 1200x630 card used when the site is shared on LinkedIn, Slack, WhatsApp etc.
	shareImage: {
		url: `${siteOrigin}/social-card.png`,
		width: 1200,
		height: 630,
		alt: `${name}, ${jobTitle}`
	},

	links: {
		github: 'https://github.com/AlexMachin1997',
		linkedin: 'https://www.linkedin.com/in/alex-machin/'
	},

	// What Alex brings, as topics (used for structured data alongside the technologies below)
	specialisms: [
		'Front-end development',
		'Design systems',
		'Component libraries',
		'Accessibility',
		'Web performance',
		'Data visualisation',
		'Agentic and conversational UI',
		'AI-assisted development',
		'Automated testing'
	],

	// Shown on the page as "Tech I work with"
	technologies: [
		'TypeScript',
		'React',
		'Next.js',
		'React Native / Expo',
		'Vue / Pinia / Nuxt',
		'TanStack',
		'Tailwind CSS',
		'Storybook',
		'Plotly',
		'Vitest',
		'React Testing Library',
		'Playwright',
		'GitHub Actions'
	]
} as const;
