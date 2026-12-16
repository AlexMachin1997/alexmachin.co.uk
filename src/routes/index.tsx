import { createFileRoute, useHydrated } from '@tanstack/react-router';

import { GitHubIcon } from '~/components/icons/GitHubIcon';
import { LinkedInIcon } from '~/components/icons/LinkedInIcon';
import { ProjectIcon } from '~/components/icons/ProjectIcon';
import { navLinks } from '~/content/navLinks';
import { projects } from '~/content/projects';
import { strengths } from '~/content/strengths';
import { profile } from '~/profile';
import { focusOnDark, focusOnLight } from '~/styles/focusStyles';
import { getDateDrivenValues } from '~/utils/dateDrivenValues';
import { scrollToSection } from '~/utils/scrollToSection';

const loader = () => ({ buildTimeDateValues: getDateDrivenValues(new Date()) });

const Index = () => {
	const { buildTimeDateValues } = Route.useLoaderData();

	// The loader ran at build time. Hydrate with its values, then switch to the visitor's date.
	const { yearsSinceIStartedWebDevelopment, currentYear } = useHydrated()
		? getDateDrivenValues(new Date())
		: buildTimeDateValues;

	return (
		<>
			<nav
				aria-label='Main'
				className='z-1000000 fixed top-0 right-0 left-0 flex flex-wrap items-center justify-around gap-x-4 bg-black px-2 pt-2 sm:py-2'
			>
				<a
					href='#About'
					className={`font-kaushan-script text-yellow inline-flex min-h-[44px] items-center rounded-sm px-1 text-3xl font-bold italic ${focusOnDark}`}
					onClick={(event) => scrollToSection(event, 'About')}
				>
					Alex Machin
				</a>

				<ul className='flex list-none gap-1 sm:gap-4'>
					{navLinks.map((navLink) => (
						<li key={navLink.id}>
							<a
								href={`#${navLink.id}`}
								className={`hover:text-yellow inline-flex min-h-[44px] items-center rounded-sm px-2 text-lg font-bold uppercase text-white sm:text-2xl ${focusOnDark}`}
								onClick={(event) => scrollToSection(event, navLink.id)}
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
						<h1 className='text-4xl font-bold leading-tight text-black sm:text-5xl sm:leading-none'>
							{profile.name}
						</h1>
						<p className='mt-3 text-xl font-bold text-black sm:text-2xl'>{profile.jobTitle}</p>
						<p className='mt-1 text-lg text-gray-700 sm:text-xl'>
							React, TypeScript &amp; AI-Native Development
						</p>
						<div className='mt-6 flex flex-wrap justify-center gap-3'>
							<a
								href='#Contact'
								onClick={(event) => scrollToSection(event, 'Contact')}
								className={`bg-yellow inline-flex min-h-[44px] items-center rounded-lg px-6 text-lg font-bold text-black ${focusOnLight}`}
							>
								Get in touch
							</a>
							<a
								href='#Projects'
								onClick={(event) => scrollToSection(event, 'Projects')}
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
						{strengths.map((strength) => (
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
						{profile.technologies.map((technology) => (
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
						{projects.map((project) => (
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
												{project.links.map((projectLink) => (
													<li key={projectLink.href} className='min-w-32 flex-1'>
														<a
															href={projectLink.href}
															className={`flex min-h-[44px] flex-col items-center justify-center rounded-sm p-2 text-center font-bold text-black underline ${focusOnLight}`}
														>
															<ProjectIcon icon={projectLink.icon} />
															{projectLink.title}
														</a>
													</li>
												))}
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
						Want to connect or chat about a project ? Get in touch via LinkedIn.
					</p>

					<div className='flex justify-center'>
						<a
							href={profile.links.linkedin}
							rel='noreferrer'
							className={`min-h-11 bg-yellow inline-flex items-center rounded-lg px-6 text-lg font-bold text-black ${focusOnLight}`}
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
								className={`flex h-12 w-12 items-center justify-center rounded-sm ${focusOnDark}`}
								rel='noreferrer'
								aria-label='GitHub'
								title='GitHub'
							>
								<GitHubIcon size={40} />
							</a>
						</li>
						<li>
							<a
								href={profile.links.linkedin}
								className={`flex h-12 w-12 items-center justify-center rounded-sm ${focusOnDark}`}
								rel='noreferrer'
								aria-label='LinkedIn'
								title='LinkedIn'
							>
								<LinkedInIcon size={40} />
							</a>
						</li>
					</ul>
					<p className='text-xl font-bold text-white'>&#169; Alex Machin {currentYear}</p>
				</div>
			</footer>
		</>
	);
};

export const Route = createFileRoute('/')({ loader, component: Index });
