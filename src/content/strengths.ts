import type { Strength } from './strengths.types';

export const strengths: Strength[] = [
	{
		title: 'Front-end architecture',
		description:
			'Structuring React, TypeScript and Vue applications so they stay easy to change as they grow, on web and mobile.'
	},
	{
		title: 'Performance',
		description:
			'Virtualised rendering and smooth interactions on web and mobile, even with large, variable-height content.'
	},
	{
		title: 'Accessible design systems',
		description:
			'WCAG-minded component libraries and design systems, built from Figma designs and documented in Storybook.'
	},
	{
		title: 'Data visualisation',
		description: 'Charts and data-rich interfaces that stay fast and readable.'
	},
	{
		title: 'Agentic & conversational UI',
		description: 'Real-time streaming chat interfaces for LLM agents.'
	},
	{
		title: 'AI-native engineering',
		description:
			'Claude Code, Cursor and Codex every day, plus my own Claude Code skills that make an agent interrogate a spec before it writes any code.'
	},
	{
		title: 'Testing-first',
		description: 'Vitest, React Testing Library and Playwright, running in CI/CD.'
	}
];
