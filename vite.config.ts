import tailwindcss from '@tailwindcss/vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
	resolve: { tsconfigPaths: true },
	// Exposes GOOGLE_ANALYTICS_TAG_CODE from the build environment as import.meta.env, read at build time
	envPrefix: ['VITE_', 'GOOGLE_ANALYTICS_'],
	plugins: [
		tailwindcss(),
		tanstackStart({
			// Every page is rendered to static HTML at build time, so Netlify serves files and runs no function
			prerender: { enabled: true, crawlLinks: false },
			pages: [{ path: '/' }, { path: '/robots.txt' }, { path: '/sitemap.xml' }]
		}),
		viteReact()
	]
});
