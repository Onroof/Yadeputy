// src/utils/trpc.ts
import { AppRouter } from '@server/router';
import { createReactQueryHooks } from '@trpc/react';
import type { inferProcedureInput, inferProcedureOutput } from '@trpc/server';
import { httpBatchLink } from '@trpc/client/links/httpBatchLink';
import { loggerLink } from '@trpc/client/links/loggerLink';
import { withTRPC } from '@trpc/next';
import { AppType } from 'next/dist/shared/lib/utils';
import { transformer } from '@shared/utils';

export const trpc = createReactQueryHooks<AppRouter>();

/**
 * This is a helper method to infer the output of a query resolver
 * @example type HelloOutput = inferQueryOutput<'hello'>
 */
export type inferQueryOutput<
	TRouteKey extends keyof AppRouter['_def']['queries']
> = inferProcedureOutput<AppRouter['_def']['queries'][TRouteKey]>;

export type inferQueryInput<
	TRouteKey extends keyof AppRouter['_def']['queries']
> = inferProcedureInput<AppRouter['_def']['queries'][TRouteKey]>;

export type inferMutationOutput<
	TRouteKey extends keyof AppRouter['_def']['mutations']
> = inferProcedureOutput<AppRouter['_def']['mutations'][TRouteKey]>;

export type inferMutationInput<
	TRouteKey extends keyof AppRouter['_def']['mutations']
> = inferProcedureInput<AppRouter['_def']['mutations'][TRouteKey]>;

const getBaseUrl = () => {
	if (typeof window !== 'undefined') return ''; // browser should use relative url
	if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`; // SSR should use vercel url
	return `http://localhost:${process.env.PORT ?? 3000}`; // dev SSR should use localhost
};

export const withTrpc = (component: AppType) =>
	withTRPC<AppRouter>({
		config({ ctx }) {
			/**
			 * If you want to use SSR, you need to use the server's full URL
			 * @link https://trpc.io/docs/ssr
			 */
			const url = `${getBaseUrl()}/api/trpc`;

			return {
				links: [
					loggerLink({
						enabled: (opts) =>
							process.env.NODE_ENV === 'development' ||
							(opts.direction === 'down' &&
								opts.result instanceof Error),
					}),
					httpBatchLink({
						url,
					}),
				],
				transformer,
				/**
				 * @link https://react-query.tanstack.com/reference/QueryClient
				 */
				queryClientConfig: {
					defaultOptions: { queries: { staleTime: 60 } },
				},
				headers() {
					if (ctx?.req) {
						return {
							...ctx.req.headers,
							'x-ssr': '1',
						};
					}
					return {};
				},
			};
		},
		/**
		 * @link https://trpc.io/docs/ssr
		 */
		ssr: false,
	})(component);
