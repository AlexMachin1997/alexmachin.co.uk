import type { ReactNode } from 'react';

import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router';

import { profile } from '~/profile';
import appCss from '~/styles/app.css?url';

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

const { title, description, shareImage } = profile;

// Read at build time from Netlify's environment. Without it (local builds, the E2E suite) GA is left out.
const googleAnalyticsTagCode = import.meta.env.GOOGLE_ANALYTICS_TAG_CODE;

const RootDocument = ({ children }: { children: ReactNode }) => (
	<html lang='en-GB'>
		<head>
			<HeadContent />
		</head>
		<body>
			{/* Google Analytics, production builds only. It tracks page views on its own. */}
			{import.meta.env.PROD && googleAnalyticsTagCode !== undefined && (
				<>
					<script
						async
						src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsTagCode}`}
					/>
					<script
						id='gtag-init'
						dangerouslySetInnerHTML={{
							__html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${googleAnalyticsTagCode}');`
						}}
					/>
				</>
			)}

			<main>{children}</main>

			<Scripts />
		</body>
	</html>
);

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: 'utf-8' },
			{ name: 'viewport', content: 'width=device-width,initial-scale=1' },
			{ title },
			{ name: 'description', content: description },
			{ name: 'author', content: profile.name },
			// Colours the browser UI on mobile to match the nav bar
			{ name: 'theme-color', content: '#22222c' },

			// Open Graph, used by LinkedIn, Facebook, Slack, WhatsApp etc.
			{ property: 'og:type', content: 'profile' },
			{ property: 'og:site_name', content: profile.name },
			{ property: 'og:locale', content: 'en_GB' },
			{ property: 'og:url', content: profile.siteUrl },
			{ property: 'og:title', content: title },
			{ property: 'og:description', content: description },
			{ property: 'og:image', content: shareImage.url },
			{ property: 'og:image:width', content: String(shareImage.width) },
			{ property: 'og:image:height', content: String(shareImage.height) },
			{ property: 'og:image:alt', content: shareImage.alt },

			{ name: 'twitter:card', content: 'summary_large_image' },
			{ name: 'twitter:title', content: title },
			{ name: 'twitter:description', content: description },
			{ name: 'twitter:image', content: shareImage.url },
			{ name: 'twitter:image:alt', content: shareImage.alt }
		],
		links: [
			// One canonical address, so search engines don't split the page between www/non-www or trailing variants
			{ rel: 'canonical', href: profile.siteUrl },
			// Icons: browsers, Google Search results (needs 48px+), and home-screen shortcuts
			{ rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
			{ rel: 'icon', href: '/favicon-96x96.png', type: 'image/png', sizes: '96x96' },
			{ rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
			{ rel: 'manifest', href: '/site.webmanifest' },
			{ rel: 'stylesheet', href: appCss },
			// Self-hosted Signika for the nav logo (see styles/app.css), preloaded because it's above the fold
			{
				rel: 'preload',
				href: '/fonts/signika-latin-700-normal.woff2',
				as: 'font',
				type: 'font/woff2',
				crossOrigin: 'anonymous'
			}
		],
		scripts: [
			{
				type: 'application/ld+json',
				// Escaped so no profile text can close the script element
				children: JSON.stringify(structuredData).replace(/</g, '\\u003c')
			}
		]
	}),
	shellComponent: RootDocument
});
