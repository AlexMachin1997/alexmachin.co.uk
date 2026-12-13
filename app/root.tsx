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
import { profile } from './profile';
import styles from './styles/app.css';

// Structured data (Google Search Central):
// - WebSite: states the preferred site name shown in search results
// - ProfilePage + Person: tells search engines this page is about Alex, and links his other profiles
const structuredData = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'WebSite',
			'@id': `${profile.siteUrl}#website`,
			name: profile.name,
			alternateName: new URL(profile.siteOrigin).hostname.replace(/^www\./, ''),
			url: profile.siteUrl
		},
		{
			'@type': 'ProfilePage',
			'@id': `${profile.siteUrl}#profile`,
			url: profile.siteUrl,
			name: profile.title,
			isPartOf: { '@id': `${profile.siteUrl}#website` },
			mainEntity: {
				'@type': 'Person',
				'@id': `${profile.siteUrl}#person`,
				name: profile.name,
				description: profile.description,
				image: profile.shareImage.url,
				jobTitle: profile.jobTitle,
				address: {
					'@type': 'PostalAddress',
					addressLocality: profile.location.locality,
					addressCountry: profile.location.countryCode
				},
				knowsAbout: [...profile.specialisms, ...profile.technologies],
				sameAs: Object.values(profile.links)
			}
		}
	]
};

export const meta: MetaFunction = ({ location }) => {
	// (pathname already starts with "/")
	const pageUrl = `${profile.siteOrigin}${location.pathname}`;
	const { title, description, shareImage } = profile;

	return {
		charset: 'utf-8',
		viewport: 'width=device-width,initial-scale=1',
		title,
		description,
		author: profile.name,
		// Colours the browser UI on mobile to match the nav bar
		'theme-color': '#22222c',

		// Open Graph, used by LinkedIn, Facebook, Slack, WhatsApp etc.
		'og:type': 'profile',
		'og:site_name': profile.name,
		'og:locale': 'en_GB',
		'og:url': pageUrl,
		'og:title': title,
		'og:description': description,
		'og:image': shareImage.url,
		'og:image:width': String(shareImage.width),
		'og:image:height': String(shareImage.height),
		'og:image:alt': shareImage.alt,

		'twitter:card': 'summary_large_image',
		'twitter:title': title,
		'twitter:description': description,
		'twitter:image': shareImage.url,
		'twitter:image:alt': shareImage.alt
	};
};

export const links: LinksFunction = () => [
	// One canonical address, so search engines don't split the page between www/non-www or trailing variants
	{ rel: 'canonical', href: profile.siteUrl },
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
