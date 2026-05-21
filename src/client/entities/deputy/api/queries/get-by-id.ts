import { trpc } from '@client/shared/trpc';
import { AppRouter } from '@server/router';
import { createSSGHelpers } from '@trpc/react/ssg';

const QUERY_NAME = 'deputy.getById';

export function useGetById(params: Params) {
	const { data: deputy, ...state } = trpc.useQuery([QUERY_NAME, params]);

	return { deputy, state };
}

useGetById.prefetch = function (
	ssgHelper: ReturnType<typeof createSSGHelpers<AppRouter>>,
	params: Params
) {
	return ssgHelper.prefetchQuery(QUERY_NAME, params as never);
};

type Params = {
	id: string;
};
