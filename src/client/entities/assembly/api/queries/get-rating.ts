import { QueryApiOptions } from '@client/shared/api-options';
import { inferQueryOutput, trpc } from '@client/shared/trpc';

export function useGetRating(
	params: Params,
	options?: QueryApiOptions<inferQueryOutput<'assembly.getRating'>>
) {
	const { data, ...state } = trpc.useQuery(
		['assembly.getRating', params],
		options
	);

	return { rating: data, ...state };
}

type Params = {
	assembly_id: string;
};
