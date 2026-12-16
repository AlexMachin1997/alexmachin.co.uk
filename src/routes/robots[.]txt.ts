import { createFileRoute } from '@tanstack/react-router';

import { profile } from '~/profile';

// Prerendered to a static robots.txt. Always the live domain, so Netlify previews never get indexed.
export const Route = createFileRoute('/robots.txt')({
	server: {
		handlers: {
			GET: () =>
				new Response(
					['User-agent: *', 'Allow: /', '', `Sitemap: ${profile.siteOrigin}/sitemap.xml`, ''].join(
						'\n'
					),
					{ headers: { 'Content-Type': 'text/plain' } }
				)
		}
	}
});
