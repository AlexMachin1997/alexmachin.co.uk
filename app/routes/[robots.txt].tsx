import type { LoaderFunction } from '@remix-run/node';

import { profile } from '~/profile';

// Always the live domain, so Netlify preview URLs never end up in search results
const domainName = profile.siteOrigin;

export const loader: LoaderFunction = () => {
	// Allow every crawler everywhere and point them at the sitemap
	const robotText = [
		'User-agent: *',
		'Allow: /',
		'',
		`Sitemap: ${domainName}/sitemap.xml`,
		''
	].join('\n');

	// return the text content, a status 200 success response, and set the content type to text/plain
	return new Response(robotText, {
		status: 200,
		headers: {
			'Content-Type': 'text/plain'
		}
	});
};
