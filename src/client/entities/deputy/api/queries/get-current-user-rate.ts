import { QueryApiOptions } from '@client/shared/api-options';
import { inferQueryOutput, trpc } from '@client/shared/trpc';
import { AppRouter } from '@server/router';
import { createSSGHelpers } from '@trpc/react/ssg';

export function useGetCurrentUserRate(
	params: Params,
	options?: QueryApiOptions<inferQueryOutput<'deputy.getMyVote'>>
) {
	const { data: currentUserRate, ...state } = trpc.useQuery(
		['deputy.getMyVote', params],
		options
	);

	return { currentUserRate, ...state };
}

useGetCurrentUserRate.prefetch = function (
	ssgHelper: ReturnType<typeof createSSGHelpers<AppRouter>>,
	params: Params
) {
	return ssgHelper.prefetchQuery('deputy.getMyVote', params);
};

type Params = {
	deputy_id: string;
};
