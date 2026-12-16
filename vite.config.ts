import tailwindcss from '@tailwindcss/vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
	resolve: { tsconfigPaths: true },
	// Lets GOOGLE_ANALYTICS_TAG_CODE through to import.meta.env
	envPrefix: ['VITE_', 'GOOGLE_ANALYTICS_'],
	plugins: [
		tailwindcss(),
		tanstackStart({
			prerender: { enabled: true, crawlLinks: false },
			pages: [{ path: '/' }, { path: '/robots.txt' }, { path: '/sitemap.xml' }]
		}),
		viteReact()
	]
});
