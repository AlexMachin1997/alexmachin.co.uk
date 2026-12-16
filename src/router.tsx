import { createRouter } from '@tanstack/react-router';

import { routeTree } from './routeTree.gen';

export const getRouter = () => createRouter({ routeTree, scrollRestoration: true });

declare module '@tanstack/react-router' {
	// The name is TanStack Router's, so the I-prefix rule can't apply
	// eslint-disable-next-line @typescript-eslint/naming-convention
	interface Register {
		router: ReturnType<typeof getRouter>;
	}
}
