import { QueryApiOptions } from '@client/shared/api-options';
import { inferQueryOutput, trpc } from '@client/shared/trpc';
import { AppRouter } from '@server/router';
import { createSSGHelpers } from '@trpc/react/ssg';

export function useGetCurrentUserRate(
	params: Params,
	options?: QueryApiOptions<inferQueryOutput<'assembly.getMyVote'>>
) {
	const { data: currentUserRate, ...state } = trpc.useQuery(
		['assembly.getMyVote', params],
		options
	);

	return { currentUserRate, ...state };
}

useGetCurrentUserRate.prefetch = function (
	ssgHelper: ReturnType<typeof createSSGHelpers<AppRouter>>,
	params: Params
) {
	return ssgHelper.prefetchQuery('assembly.getMyVote', params);
};

type Params = {
	assembly_id: string;
};
