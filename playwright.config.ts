import { defineConfig, devices } from '@playwright/test';

const PORT = 8899;

/**
 * Local-only baseline suite for the TanStack Start migration (docs/02-playwright-e2e-baseline).
 * Screenshot baselines are captured on Windows, so this never runs in CI.
 */
export default defineConfig({
	testDir: './e2e',
	fullyParallel: true,
	forbidOnly: true,
	reporter: [['list'], ['html', { open: 'never' }]],
	use: {
		baseURL: `http://localhost:${PORT}`,
		// The page already honours reduced motion, so nav scrolling is instant and needs no waiting
		reducedMotion: 'reduce',
		trace: 'retain-on-failure'
	},
	expect: {
		toHaveScreenshot: { maxDiffPixels: 0, animations: 'disabled' }
	},
	projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
	webServer: {
		command: `npm run build:e2e && cross-env PORT=${PORT} NODE_ENV=production remix-serve build`,
		url: `http://localhost:${PORT}/`,
		// A server left over from an earlier run fails the run instead of being tested by mistake
		reuseExistingServer: false,
		timeout: 120_000
	}
});
