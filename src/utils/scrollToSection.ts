import type { MouseEvent } from 'react';

// The links are plain #anchors so they work without JavaScript; with it, scroll smoothly instead
export const scrollToSection = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
	event.preventDefault();

	const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	document.getElementById(id)?.scrollIntoView({
		behavior: prefersReducedMotion ? 'auto' : 'smooth',
		block: 'start',
		inline: 'nearest'
	});
};
