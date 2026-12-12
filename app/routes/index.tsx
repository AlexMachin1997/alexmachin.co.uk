import * as React from 'react';

import * as yup from 'yup';

import { useLoaderData, Form, useActionData, useTransition } from '@remix-run/react';
import { json } from '@remix-run/node';
import type { ActionFunction } from '@remix-run/node';

// TODO: Remove these dependencies once I find a better icon alternative
import { ReactLogo, Github } from 'styled-icons/boxicons-logos';
import { Expo, Graphql } from 'styled-icons/simple-icons';
import {
	TwitterWithCircle as Twitter,
	InstagramWithCircle as Instagram,
	LinkedinWithCircle as LinkedIn
} from 'styled-icons/entypo-social';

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

type ActionData = {
	errors?: { [key: string]: string } | null;
	data?: string | null;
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

	// The tech I work with day to day
	const technologies: string[] = [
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
	];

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
					icon: 'expo',
					link: 'https://expo.io/@alexmachin1997/Shopping-List-Assistant',
					title: 'Expo preview'
				},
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

export const action: ActionFunction = async ({ request }) => {
	// Get the formData
	const formData = await request.formData();
	const baseUrl = request.url;

	const encode = (data: Object) =>
		Object.keys(data)
			.map((key: string) => {
				// Attempt to get the form value
				const foundValue = formData.get(key);

				// foundValue must be of type string
				if (typeof foundValue === 'string') {
					return `${encodeURIComponent(key)}=${encodeURIComponent(foundValue)}`;
				}

				return '';
			})
			.filter((el) => el !== '')
			.join('&');

	// Parse the formData object
	const parsedFormData: Object = Object.fromEntries(formData);

	// Create the Form validation schema
	const validationSchema = yup.object({
		Name: yup.string().required('This is a required field'),
		EmailAddress: yup
			.string()
			.email('You must provide a valid email')
			.required('This is a required field'),
		Message: yup.string().required('This is a required field')
	});

	// Validate the formData provided via "Yup"
	try {
		// Validate the formData against the provided schema, don't abort early validate all the possible fields at once.
		await validationSchema.validate(parsedFormData, { abortEarly: false });
	} catch (err: any) {
		// This will hold the yup error message
		let ValidationErrors = {} as { [key: string]: string };

		// Loop through the yup errors provided
		err.inner.forEach((error: { path: string; message: string }) => {
			// If the error path exists update the ValidationErrors object with the path and error message.
			if (error.path) {
				ValidationErrors = {
					...ValidationErrors,
					[error.path]: error.message
				};
			}
		});

		return json<ActionData>({
			errors: ValidationErrors
		});
	}

	// Encode the formData to a string e.g. firstName=Alex&lastName=Machin etc
	const encodedFormData: string = encode({ ...parsedFormData });

	// Attempt to submit the Netlify form
	try {
		// Perform the request, 'Netlify' should handle this correctly when they host the site and in development it will just succeed.
		const response = await fetch(`${baseUrl}/form-data`, {
			method: 'POST',
			body: encodedFormData,
			headers: {
				'Content-Type': 'application/x-www-form-urlencoded'
			}
		});

		// If the network request status isn't 200 then we class it as a "failure"
		if ((response?.status ?? 500) !== 200) {
			throw Error('Something went wrong whilst trying to submit the form.');
		}

		// Return the empty response as this is a successful response.
		return json<ActionData>({
			errors: null,
			data: 'Your message was successfully sent, I will get back to you shortly.'
		});
	} catch (err: any) {
		console.log('Server error:', err?.message);
		return json<ActionData>({
			errors: {
				message: err?.message ?? "'Something went wrong try again'"
			}
		});
	}
};

// Shared focus styles, so keyboard users can always see where they are
const focusOnDark =
	'rounded focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow';
const focusOnLight =
	'rounded focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black';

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

	// Handles any actions dispatched via Forms
	const actionData = useActionData() as ActionData;

	// Tracks our various action states
	const transition = useTransition();

	const state: 'idle' | 'success' | 'error' | 'submitting' = React.useMemo(() => {
		// If the submission exists then it's a submitting status
		if (transition.state === 'loading') {
			return 'submitting';
		}

		// If there is some form of data from the action then it's a success status
		if (actionData?.data) {
			return 'success';
		}

		// If there is some errors then it's an error status
		if (actionData?.errors) {
			return 'error';
		}

		// If none of the above is met then it's an idle status
		return 'idle';
	}, [transition.state, actionData]);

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

			case 'expo': {
				return (
					<div className='text-black'>
						<Expo size='48' />
					</div>
				);
			}

			default: {
				return null;
			}
		}
	};

	// Stores a reference to the Form, allows us to reset the values
	const formRef = React.useRef<HTMLFormElement | null>(null);

	// Stores a reference to the name field allow us to refocus to the value
	const formNameFieldRef = React.useRef<HTMLInputElement | null>(null);

	React.useEffect(() => {
		if (state === 'success') {
			formRef.current?.reset();
		}
	}, [state]);

	const inputClassName =
		'mt-1 w-full rounded-md border-2 border-gray-300 p-3 text-base text-black focus:border-black focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black';

	return (
		<>
			<nav
				aria-label='Main'
				className='fixed top-0 right-0 left-0 z-[1000000] flex flex-wrap items-center justify-around gap-x-4 bg-black px-2 pt-2 sm:py-2'
			>
				<a
					href='#About'
					className={`inline-flex min-h-[44px] items-center px-1 font-kaushan-script text-3xl font-bold italic text-yellow ${focusOnDark}`}
					onClick={(event) => handleNavClick(event, 'About')}
				>
					Alex Machin
				</a>

				<ul className='flex list-none gap-1 sm:gap-4'>
					{navLinks.map((navLink) => (
						<li key={navLink.id}>
							<a
								href={`#${navLink.id}`}
								className={`inline-flex min-h-[44px] items-center px-2 text-lg font-bold uppercase text-white hover:text-yellow sm:text-2xl ${focusOnDark}`}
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
						<p className='mb-2 text-lg font-bold text-black'>Hi, I&apos;m Alex Machin</p>
						<h1 className='text-4xl font-bold leading-tight text-black sm:text-5xl'>
							Front-End Engineer
						</h1>
						<p className='mt-3 text-xl text-gray-700 sm:text-2xl'>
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
						<p>
							I&apos;m a front-end engineer from Sheffield with {yearsSinceIStartedWebDevelopment}+
							years&apos; experience building fast, accessible, data-rich web and mobile products in
							React, TypeScript, Vue and React Native.
						</p>

						<p>
							At Razor I led front-end development of DataQI, their flagship enterprise agentic AI
							platform: real-time streaming LLM agent chat, data visualisation, and the design
							system it runs on.
						</p>

						<p>
							I have a deep understanding of the browser and rendering performance, and I engineer
							AI-natively every day with Claude Code, Cursor and Codex. I&apos;m rigorous about
							specs, and I own every line I ship.
						</p>
					</div>

					<h3 className='mt-12 mb-6 text-center text-2xl font-bold text-black'>What I bring</h3>

					<ul className='flex flex-wrap justify-center gap-4'>
						{strengths?.map((strength) => (
							<li
								key={strength.title}
								className='w-full rounded-lg border-2 border-gray-200 p-5 text-left sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]'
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
											<ul className='grid grid-cols-2 gap-2'>
												{project?.links?.map(
													(projectLink: ProjectLink, projectLinkIndex: number) => (
														<li key={`${project.title}-${projectLink.icon}-${projectLinkIndex}`}>
															<a
																href={projectLink.link}
																className={`flex min-h-[44px] flex-col items-center justify-center p-2 text-center text-black underline ${focusOnLight}`} // Prev's layout shift when the icons load/render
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
						Got a role or project in mind? Send me a message and I&apos;ll get back to you.
					</p>

					{actionData?.errors?.message && (
						<h3 role='alert' className='text-center text-2xl font-bold text-red-700'>
							{actionData?.errors?.message ?? ''}
						</h3>
					)}

					<Form
						method='post'
						action='/?index'
						noValidate
						ref={formRef}
						aria-hidden={state === 'success'}
						style={{ display: state === 'success' ? 'none' : 'block' }}
						replace={false}
						name='Contact_Me'
						data-netlify='true'
					>
						<fieldset className='flex flex-col' disabled={state === 'submitting'}>
							<input type='hidden' name='form-name' value='Contact_Me' />

							<label className='hidden' htmlFor='bot-field'>
								Don’t fill this out if you’re human: <input name='bot-field' />
							</label>

							<p className='pb-4 text-base text-gray-700'>
								Fields marked <span className='font-bold text-red-700'>*</span> are required.
							</p>

							<label htmlFor='name' className='flex flex-col pb-4 text-left text-base'>
								<span className='flex font-bold'>
									Name
									<span aria-hidden='true' className='pl-1 text-red-700'>
										*
									</span>
								</span>
								<input
									id='name'
									type='text'
									placeholder='Your name'
									name='Name'
									autoComplete='name'
									aria-required='true'
									aria-invalid={(actionData?.errors?.Name ?? '') !== ''}
									className={inputClassName}
									ref={formNameFieldRef}
								/>
								{(actionData?.errors?.Name ?? '') !== '' && (
									<p className='flex pt-1 text-base font-bold text-red-700'>
										{actionData?.errors?.Name ?? ''}
									</p>
								)}
							</label>

							<label htmlFor='email' className='flex flex-col pb-4 text-left text-base'>
								<span className='flex font-bold'>
									Email Address
									<span aria-hidden='true' className='pl-1 text-red-700'>
										*
									</span>
								</span>
								<input
									id='email'
									type='email'
									placeholder='you@example.com'
									name='EmailAddress'
									autoComplete='email'
									aria-required='true'
									aria-invalid={(actionData?.errors?.EmailAddress ?? '') !== ''}
									className={inputClassName}
								/>
								{(actionData?.errors?.EmailAddress ?? '') !== '' && (
									<p className='flex pt-1 text-base font-bold text-red-700'>
										{actionData?.errors?.EmailAddress ?? ''}
									</p>
								)}
							</label>

							<label htmlFor='message' className='flex flex-col pb-6 text-left text-base'>
								<span className='flex font-bold'>
									Message
									<span aria-hidden='true' className='pl-1 text-red-700'>
										*
									</span>
								</span>
								<textarea
									id='message'
									placeholder='Your message'
									name='Message'
									rows={5}
									aria-required='true'
									aria-invalid={(actionData?.errors?.Message ?? '') !== ''}
									className={inputClassName}
								/>
								{(actionData?.errors?.Message ?? '') !== '' && (
									<p className='flex pt-1 text-base font-bold text-red-700'>
										{actionData?.errors?.Message ?? ''}
									</p>
								)}
							</label>

							<button
								type='submit'
								className={`mx-auto min-h-[44px] w-full rounded-lg bg-yellow py-2 px-16 text-lg font-bold text-black disabled:opacity-60 sm:w-auto ${focusOnLight}`}
								disabled={state === 'submitting'}
							>
								{state !== 'submitting' ? 'Submit' : 'Submitting....'}
							</button>
						</fieldset>
					</Form>

					<div aria-live='polite' style={{ display: state === 'success' ? 'block' : 'none' }}>
						{actionData?.data && (
							<h3 className='p-4 text-center text-2xl sm:text-3xl'>{actionData?.data ?? ''}</h3>
						)}
					</div>
				</div>
			</section>

			<footer className='bg-black py-6'>
				<div className='flex flex-col flex-wrap items-center gap-4 md:flex-row md:justify-around'>
					<ul className='flex justify-around gap-2'>
						<li>
							<a
								href='https://github.com/AlexMachin1997'
								className={`flex h-12 w-12 items-center justify-center text-white ${focusOnDark}`}
								rel='noreferrer'
								aria-label='GitHub'
								title='GitHub'
							>
								<Github size='40' />
							</a>
						</li>
						<li>
							<a
								href='https://twitter.com/AlexMachin97'
								className={`flex h-12 w-12 items-center justify-center text-blue-400 ${focusOnDark}`}
								rel='noreferrer'
								aria-label='Twitter'
								title='Twitter'
							>
								<Twitter size='40' />
							</a>
						</li>
						<li>
							<a
								href='https://www.instagram.com/alexmachin1997/'
								className={`flex h-12 w-12 items-center justify-center text-pink-500 ${focusOnDark}`}
								rel='noreferrer'
								aria-label='Instagram'
								title='Instagram'
							>
								<Instagram size='40' />
							</a>
						</li>
						<li>
							<a
								href='https://www.linkedin.com/in/alex-machin/'
								className={`flex h-12 w-12 items-center justify-center text-sky-500 ${focusOnDark}`}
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
