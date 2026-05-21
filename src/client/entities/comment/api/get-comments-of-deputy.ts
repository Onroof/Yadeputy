import { QueryApiOptions } from '@client/shared/api-options';
import { inferQueryOutput, trpc } from '@client/shared/trpc';
import { AppRouter } from '@server/router';
import { createSSGHelpers } from '@trpc/react/ssg';

const QUERY_NAME = 'deputy.getComments' as const;

export function useGetCommentsOfDeputy(
	params: Params,
	options?: QueryApiOptions
) {
	const { data: comments, ...state } = trpc.useQuery(
		['deputy.getComments', params],
		options
	);

	return {
		comments: comments as inferQueryOutput<typeof QUERY_NAME>,
		state,
	};
}

useGetCommentsOfDeputy.prefetch = function (
	ssgHelper: ReturnType<typeof createSSGHelpers<AppRouter>>,
	params: Params
) {
	return ssgHelper.prefetchQuery(QUERY_NAME, params as never);
};

type Params = {
	deputy_id: string;
};
