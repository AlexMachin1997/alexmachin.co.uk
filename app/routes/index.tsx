import type * as React from 'react';

import { useLoaderData } from '@remix-run/react';
import { json } from '@remix-run/node';

// TODO: Remove these dependencies once I find a better icon alternative
import { ReactLogo, Github } from 'styled-icons/boxicons-logos';
import { Graphql } from 'styled-icons/simple-icons';
import { LinkedinWithCircle as LinkedIn } from 'styled-icons/entypo-social';

import { profile } from '~/profile';

type Strength = {
	title: string;
	description: string;
};

type ProjectLink = {
	link: string;
	icon: string;
	title: string;
};

type Project = {
	title: string;
	description: string;
	imageUrl: string;
	links: ProjectLink[];
};

type LoaderData = {
	strengths: Strength[];
	technologies: string[];
	yearsSinceIStartedWebDevelopment: number;
	currentYear: number;
	projects: Project[];
};

export const loader = async () => {
	// What I bring to a team
	const strengths: Strength[] = [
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

	// The tech I work with day to day (shared with the structured data in root.tsx)
	const technologies: string[] = [...profile.technologies];

	const projects: Project[] = [
		{
			title: 'TheOpenMovieDB Clone',
			description:
				"An ongoing side project recreating TheMovieDB's web app, with a React front end and a GraphQL API.",
			imageUrl: '/TheOpenMovieDB.jpg',
			links: [
				{
					icon: 'react',
					link: 'https://github.com/AlexMachin1997/TheOpenMovieDB-React-Example',
					title: 'React repository'
				},
				{
					icon: 'graphql',
					link: 'https://github.com/AlexMachin1997/TheOpenMovieDB-GraphQL-Example',
					title: 'GraphQL repository'
				}
			]
		},
		{
			title: 'Shopping List Assistant',
			description: 'A cross-platform mobile shopping list app built with React Native and Expo.',
			imageUrl: '/Shopping-Assistant.png',
			links: [
				{
					icon: 'react',
					link: 'https://github.com/AlexMachin1997/Shopping-List-Assistant-With-Expo',
					title: 'React repository'
				}
			]
		}
	];

	// Whole years since I started my first web development job (August 2019), e.g. Dec 2026 = 7
	const startedWebDevelopment = new Date(2019, 7, 1);
	const today = new Date();
	const yearsSinceIStartedWebDevelopment =
		today.getFullYear() -
		startedWebDevelopment.getFullYear() -
		(today.getMonth() < startedWebDevelopment.getMonth() ? 1 : 0);

	// Get the current year e.g. 2022
	const currentYear = today.getFullYear();

	return json<LoaderData>({
		strengths,
		technologies,
		yearsSinceIStartedWebDevelopment,
		currentYear,
		projects
	});
};

// Shared focus styles, so keyboard users can always see where they are
const focusOnDark =
	'focus:outline-hidden focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow';
const focusOnLight =
	'focus:outline-hidden focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black';

const navLinks = [
	{ id: 'About', label: 'About' },
	{ id: 'Projects', label: 'Projects' },
	{ id: 'Contact', label: 'Contact' }
];

const Index = () => {
	const scrollTo = (id: string) => {
		// Attempt to find the element y id
		const element = document.getElementById(id);

		// If the element can be found then scroll that section into view (smoothly, unless the user prefers reduced motion)
		if (element !== null) {
			const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

			element.scrollIntoView({
				behavior: prefersReducedMotion ? 'auto' : 'smooth',
				block: 'start',
				inline: 'nearest'
			});
		}
	};

	// Keeps the in-page links working without JavaScript, but uses the scroll helper when it's available
	const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
		event.preventDefault();
		scrollTo(id);
	};

	// Handles the page data setup
	const { strengths, technologies, yearsSinceIStartedWebDevelopment, currentYear, projects } =
		useLoaderData() as LoaderData;

	// Map the icon name provided to icon
	const getIcon = (icon: string): React.ReactNode | null => {
		switch (icon) {
			case 'graphql': {
				return (
					<div className='text-pink-600'>
						<Graphql size='48' />
					</div>
				);
			}

			case 'react': {
				return (
					<div className='text-blue-500'>
						<ReactLogo size='48' />
					</div>
				);
			}

			default: {
				return null;
			}
		}
	};

	return (
		<>
			<nav
				aria-label='Main'
				className='fixed top-0 right-0 left-0 z-1000000 flex flex-wrap items-center justify-around gap-x-4 bg-black px-2 pt-2 sm:py-2'
			>
				<a
					href='#About'
					className={`inline-flex min-h-[44px] items-center rounded-sm px-1 font-kaushan-script text-3xl font-bold text-yellow italic ${focusOnDark}`}
					onClick={(event) => handleNavClick(event, 'About')}
				>
					Alex Machin
				</a>

				<ul className='flex list-none gap-1 sm:gap-4'>
					{navLinks.map((navLink) => (
						<li key={navLink.id}>
							<a
								href={`#${navLink.id}`}
								className={`inline-flex min-h-[44px] items-center rounded-sm px-2 text-lg font-bold text-white uppercase hover:text-yellow sm:text-2xl ${focusOnDark}`}
								onClick={(event) => handleNavClick(event, navLink.id)}
							>
								{navLink.label}
							</a>
						</li>
					))}
				</ul>
			</nav>

			<section
				id='About'
				className='scroll-mt-28 bg-white px-4 pt-32 pb-12 sm:scroll-mt-16 sm:pt-28'
			>
				<div className='mx-auto max-w-[1000px]'>
					<header className='mx-auto max-w-2xl py-6 text-center sm:py-10'>
						<p className='mb-2 text-lg font-bold text-black'>Hi, I&apos;m</p>
						{/* The name is the h1 so searches for "Alex Machin" match the page's main heading */}
						<h1 className='text-4xl leading-tight font-bold text-black sm:text-5xl sm:leading-none'>
							{profile.name}
						</h1>
						<p className='mt-3 text-xl font-bold text-black sm:text-2xl'>{profile.jobTitle}</p>
						<p className='mt-1 text-lg text-gray-700 sm:text-xl'>
							React, TypeScript &amp; AI-Native Development
						</p>
						<div className='mt-6 flex flex-wrap justify-center gap-3'>
							<a
								href='#Contact'
								onClick={(event) => handleNavClick(event, 'Contact')}
								className={`inline-flex min-h-[44px] items-center rounded-lg bg-yellow px-6 text-lg font-bold text-black ${focusOnLight}`}
							>
								Get in touch
							</a>
							<a
								href='#Projects'
								onClick={(event) => handleNavClick(event, 'Projects')}
								className={`inline-flex min-h-[44px] items-center rounded-lg border-2 border-black px-6 text-lg font-bold text-black ${focusOnLight}`}
							>
								View projects
							</a>
						</div>
					</header>

					<h2 className='mb-5 text-center text-3xl font-medium text-black sm:text-4xl'>About Me</h2>

					<div className='mx-auto max-w-2xl space-y-5 text-lg text-black'>
						{/* Kept deliberately evergreen: no employers, dates or tech lists, so it doesn't need updating with the CV */}
						<p>
							I&apos;m a front-end engineer based in Sheffield with{' '}
							{yearsSinceIStartedWebDevelopment}+ years&apos; experience. I build fast, accessible
							web and mobile interfaces, and I especially enjoy design systems and data-heavy UIs.
						</p>

						<p>
							I like turning designs into components that are a pleasure to reuse. I use AI tooling
							every day to move faster, with clear specs and tests to make sure the work holds up.
						</p>

						<p>
							I&apos;m a front-end specialist, but I&apos;m comfortable across the stack in Node.js,
							with Express, NestJS and GraphQL, and I&apos;m open to full-stack roles alongside
							experienced back-end engineers. Outside work I&apos;m usually building side projects
							to try out new tools.
						</p>
					</div>

					<h3 className='mt-12 mb-6 text-center text-2xl font-bold text-black'>What I bring</h3>

					<ul className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
						{strengths?.map((strength) => (
							<li
								key={strength.title}
								className='rounded-lg border-2 border-gray-200 p-5 text-left'
							>
								<h4 className='mb-2 text-xl font-bold text-black'>{strength.title}</h4>
								<p className='text-base text-gray-700'>{strength.description}</p>
							</li>
						))}
					</ul>

					<h3 className='mt-12 mb-6 text-center text-2xl font-bold text-black'>Tech I work with</h3>

					<ul className='mx-auto flex max-w-3xl flex-wrap justify-center gap-2'>
						{technologies?.map((technology) => (
							<li
								key={technology}
								className='rounded-full bg-black px-4 py-2 text-base font-bold text-white'
							>
								{technology}
							</li>
						))}
					</ul>
				</div>
			</section>

			<section id='Projects' className='scroll-mt-28 bg-slate-100 px-4 py-12 sm:scroll-mt-16'>
				<div className='mx-auto max-w-[1000px] text-center'>
					<h2 className='text-3xl font-medium text-black sm:text-4xl'>Projects</h2>

					<p className='mx-auto mt-3 max-w-2xl text-lg text-black'>
						Side projects I build outside of work to try out new tools. Both are still in progress.
					</p>

					<ul className='mt-8 grid grid-cols-1 gap-8 md:grid-cols-2'>
						{projects?.map((project) => (
							<li className='flex h-full w-full rounded-lg bg-white p-4 sm:p-6' key={project.title}>
								<div className='flex w-full flex-col'>
									<img
										src={project.imageUrl}
										alt={`${project.title} artwork`}
										width={250}
										height={250}
										className='mx-auto aspect-square h-auto w-full max-w-[250px] rounded-3xl object-cover'
									/>

									<div className='flex flex-1 flex-col justify-between'>
										<div className='py-4'>
											<h3 className='pb-3 text-2xl font-bold text-black'>{project.title}</h3>
											<p className='text-lg text-black'>{project.description}</p>
										</div>

										<div>
											<h4 className='pb-3 text-center text-lg font-bold text-black'>Links</h4>
											<ul className='flex flex-wrap justify-center gap-2'>
												{project?.links?.map(
													(projectLink: ProjectLink, projectLinkIndex: number) => (
														<li
															key={`${project.title}-${projectLink.icon}-${projectLinkIndex}`}
															className='min-w-32 flex-1'
														>
															<a
																href={projectLink.link}
																className={`flex min-h-[44px] flex-col items-center justify-center rounded-sm p-2 text-center font-bold text-black underline ${focusOnLight}`} // Prev's layout shift when the icons load/render
															>
																{getIcon(projectLink.icon)}
																{projectLink.title}
															</a>
														</li>
													)
												) ?? 'No projects available'}
											</ul>
										</div>
									</div>
								</div>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section id='Contact' className='scroll-mt-28 bg-white sm:scroll-mt-16'>
				<div className='mx-auto max-w-[800px] px-4 py-12 sm:px-12'>
					<h2 className='text-center text-3xl font-medium text-black sm:text-4xl'>Contact</h2>

					<p className='mt-3 mb-6 text-center text-lg text-black'>
						Open to new roles? Get in touch on LinkedIn.
					</p>

					<div className='flex justify-center'>
						<a
							href={profile.links.linkedin}
							rel='noreferrer'
							className={`inline-flex min-h-[44px] items-center rounded-lg bg-yellow px-6 text-lg font-bold text-black ${focusOnLight}`}
						>
							Message me on LinkedIn
						</a>
					</div>
				</div>
			</section>

			<footer className='bg-black py-6'>
				<div className='flex flex-col flex-wrap items-center gap-4 md:flex-row md:justify-around'>
					<ul className='flex justify-around gap-2'>
						<li>
							<a
								href={profile.links.github}
								className={`flex h-12 w-12 items-center justify-center rounded-sm text-white ${focusOnDark}`}
								rel='noreferrer'
								aria-label='GitHub'
								title='GitHub'
							>
								<Github size='40' />
							</a>
						</li>
						<li>
							<a
								href={profile.links.linkedin}
								className={`flex h-12 w-12 items-center justify-center rounded-sm text-sky-500 ${focusOnDark}`}
								rel='noreferrer'
								aria-label='LinkedIn'
								title='LinkedIn'
							>
								<LinkedIn size='40' />
							</a>
						</li>
					</ul>
					<p className='text-xl font-bold text-white'>&#169; Alex Machin {currentYear}</p>
				</div>
			</footer>
		</>
	);
};
export default Index;
