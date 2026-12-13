import type { LoaderFunction } from '@remix-run/node';

import { profile } from '~/profile';

// Always the live domain, so Netlify preview URLs never end up in search results
const domainName = profile.siteOrigin;

export const loader: LoaderFunction = () => {
	// A single-page site, so the sitemap only lists the home page
	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
	<url>
		<loc>${domainName}/</loc>
		<changefreq>monthly</changefreq>
		<priority>1.0</priority>
	</url>
</urlset>
`;

	// return the text content, a status 200 success response, and set the content type to application/xml
	return new Response(sitemap, {
		status: 200,
		headers: {
			'Content-Type': 'application/xml'
		}
	});
};
