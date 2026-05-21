import { inferQueryOutput, trpc } from '@client/shared/trpc';
import { AppRouter } from '@server/router';
import { createSSGHelpers } from '@trpc/react/ssg';

const QUERY_NAME = 'assembly.getComments';

export function useGetCommentsOfAssembly(params: Params) {
	const { data, ...state } = trpc.useQuery([QUERY_NAME, params]);

	return { comments: data as inferQueryOutput<typeof QUERY_NAME>, state };
}

useGetCommentsOfAssembly.prefetch = function (
	ssgHelper: ReturnType<typeof createSSGHelpers<AppRouter>>,
	params: Params
) {
	return ssgHelper.prefetchQuery(QUERY_NAME, params as never);
};

type Params = {
	assembly_id: string;
};
