// src/pages/api/trpc/[trpc].ts
import { createNextApiHandler } from '@trpc/server/adapters/next';
import { prisma } from '../../../server/db/client';
import { appRouter } from '../../../server/router';
import { createContext } from '../../../server/router/context';

// export API handler
export default createNextApiHandler({
	router: appRouter,
	createContext,
	batching: {
		enabled: true,
	},
	teardown: () => prisma.$disconnect(),
	onError({ error }) {
		console.error('Error appeared:', error);
		if (error.code === 'INTERNAL_SERVER_ERROR') {
			// send to bug reporting
		}
	},
});
