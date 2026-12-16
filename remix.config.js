/**
 * @type {import('@remix-run/dev').AppConfig}
 */

// The E2E suite (npm run test:e2e) builds for a plain Node server so it can run under remix-serve
// without the Netlify CLI. Every other build is the Netlify Function build that gets deployed.
const buildForNode = process.env.REMIX_TARGET === 'node';

module.exports = {
	serverBuildTarget: buildForNode ? 'node-cjs' : 'netlify',
	server: buildForNode ? undefined : './server.js',
	ignoredRouteFiles: ['**/.*'],
	devServerPort: 8002
	// appDirectory: "app",
	// assetsBuildDirectory: "public/build",
	// serverBuildPath: ".netlify/functions-internal/server.js",
	// publicPath: "/build/",
};
