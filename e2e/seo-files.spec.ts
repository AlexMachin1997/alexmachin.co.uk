import { profile } from '../app/profile';

import { expect, test } from './utils/fixtures';

// The content type is matched by family, not exactly: after the migration these are static files
// with whatever header Netlify sends.

test('robots.txt allows everything and points at the sitemap', async ({ request }) => {
	const response = await request.get('/robots.txt');

	expect(response.status()).toBe(200);
	expect(response.headers()['content-type']).toMatch(/^text\/plain/);
	expect(await response.text()).toBe(
		['User-agent: *', 'Allow: /', '', `Sitemap: ${profile.siteOrigin}/sitemap.xml`, ''].join('\n')
	);
});

test('sitemap.xml lists the home page', async ({ request }) => {
	const response = await request.get('/sitemap.xml');

	expect(response.status()).toBe(200);
	expect(response.headers()['content-type']).toMatch(/xml/);
	expect(await response.text()).toBe(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
	<url>
		<loc>${profile.siteOrigin}/</loc>
		<changefreq>monthly</changefreq>
		<priority>1.0</priority>
	</url>
</urlset>
`);
});
