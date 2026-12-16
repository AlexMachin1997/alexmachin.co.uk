import { createFileRoute } from '@tanstack/react-router';

import { profile } from '~/profile';

// Prerendered to a static sitemap.xml. A single-page site, so it only lists the home page.
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
	<url>
		<loc>${profile.siteOrigin}/</loc>
		<changefreq>monthly</changefreq>
		<priority>1.0</priority>
	</url>
</urlset>
`;

export const Route = createFileRoute('/sitemap.xml')({
	server: {
		handlers: {
			GET: () => new Response(sitemap, { headers: { 'Content-Type': 'application/xml' } })
		}
	}
});
