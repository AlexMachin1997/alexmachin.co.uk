import type { LinksFunction, MetaFunction, LoaderFunction } from '@remix-run/node';
import { json } from '@remix-run/node';
import {
	Links,
	LiveReload,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
	useLoaderData
} from '@remix-run/react';
import styles from './styles/app.css';

const siteOrigin = 'https://www.alexmachin.co.uk';
const title = 'Alex Machin | Front-End Engineer in Sheffield';
const description =
	'Alex Machin is a front-end engineer in Sheffield, building fast, accessible web and mobile interfaces with React and TypeScript.';
// 1200x630 card used when the site is shared on LinkedIn, Slack, WhatsApp etc.
const shareImageUrl = `${siteOrigin}/social-card.png`;

// Structured data (Google Search Central):
// - WebSite: states the preferred site name shown in search results
// - ProfilePage + Person: tells search engines this page is about Alex, and links his other profiles
const structuredData = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'WebSite',
			'@id': `${siteOrigin}/#website`,
			name: 'Alex Machin',
			alternateName: 'alexmachin.co.uk',
			url: `${siteOrigin}/`
		},
		{
			'@type': 'ProfilePage',
			'@id': `${siteOrigin}/#profile`,
			url: `${siteOrigin}/`,
			name: title,
			isPartOf: { '@id': `${siteOrigin}/#website` },
			mainEntity: {
				'@type': 'Person',
				'@id': `${siteOrigin}/#alex`,
				name: 'Alex Machin',
				description,
				image: shareImageUrl,
				jobTitle: 'Front-End Engineer',
				address: { '@type': 'PostalAddress', addressLocality: 'Sheffield', addressCountry: 'GB' },
				knowsAbout: [
					'Front-end development',
					'React',
					'TypeScript',
					'React Native',
					'Vue',
					'Design systems',
					'Accessibility',
					'Data visualisation'
				],
				sameAs: ['https://github.com/AlexMachin1997', 'https://www.linkedin.com/in/alex-machin/']
			}
		}
	]
};

export const meta: MetaFunction = ({ location }) => {
	// (pathname already starts with "/")
	const pageUrl = `${siteOrigin}${location.pathname}`;

	return {
		charset: 'utf-8',
		viewport: 'width=device-width,initial-scale=1',
		title,
		description,
		author: 'Alex Machin',
		// Colours the browser UI on mobile to match the nav bar
		'theme-color': '#22222c',

		// Open Graph, used by LinkedIn, Facebook, Slack, WhatsApp etc.
		'og:type': 'profile',
		'og:site_name': 'Alex Machin',
		'og:locale': 'en_GB',
		'og:url': pageUrl,
		'og:title': title,
		'og:description': description,
		'og:image': shareImageUrl,
		'og:image:width': '1200',
		'og:image:height': '630',
		'og:image:alt': 'Alex Machin, Front-End Engineer',

		'twitter:card': 'summary_large_image',
		'twitter:title': title,
		'twitter:description': description,
		'twitter:image': shareImageUrl,
		'twitter:image:alt': 'Alex Machin, Front-End Engineer'
	};
};

export const links: LinksFunction = () => [
	// One canonical address, so search engines don't split the page between www/non-www or trailing variants
	{ rel: 'canonical', href: `${siteOrigin}/` },
	// Icons: browsers, Google Search results (needs 48px+), and home-screen shortcuts
	{ rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
	{ rel: 'icon', href: '/favicon-96x96.png', type: 'image/png', sizes: '96x96' },
	{ rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
	{ rel: 'manifest', href: '/site.webmanifest' },
	{ rel: 'stylesheet preload', href: styles, as: 'style' },
	// Self-hosted Signika for the nav logo (see styles/app.css), preloaded because it's above the fold
	{
		rel: 'preload',
		href: '/fonts/signika-latin-700-normal.woff2',
		as: 'font',
		type: 'font/woff2',
		crossOrigin: 'anonymous'
	}
];

type LoaderData = {
	GOOGLE_ANALYTICS_TAG_CODE: string | undefined;
};

export const loader: LoaderFunction = () =>
	json<LoaderData>({
		GOOGLE_ANALYTICS_TAG_CODE: process.env.GOOGLE_ANALYTICS_TAG_CODE
	});

const App = () => {
	const { GOOGLE_ANALYTICS_TAG_CODE } = useLoaderData<LoaderData>();

	return (
		<html lang='en-GB'>
			<head>
				<Meta />
				<Links />
				<script
					type='application/ld+json'
					// eslint-disable-next-line react/no-danger
					dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
				/>
			</head>
			<body>
				{/*

					Google Analytics Setup:

					- The following code was found from https://github.com/remix-run/remix/blob/main/examples/google-analytics/app/root.tsx

					- When in Production mode inject the Google tracking code, will track page views automatically.

					- The main google analytics code is injected below via async scripts
				*/}
				{process.env.NODE_ENV === 'production' && (
					<>
						<script
							async
							src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_TAG_CODE}`}
						/>

						<script
							async
							id='gtag-init'
							// eslint-disable-next-line react/no-danger
							dangerouslySetInnerHTML={{
								__html: `
                	window.dataLayer = window.dataLayer || [];

									function gtag(){
										dataLayer.push(arguments);
									}

									gtag('js', new Date());

                	gtag('config', '${GOOGLE_ANALYTICS_TAG_CODE}');
              `
							}}
						/>
					</>
				)}

				{/* The main layout for the application */}
				<main>
					<Outlet />
				</main>

				<ScrollRestoration />

				<Scripts />

				<LiveReload />
			</body>
		</html>
	);
};

export default App;
