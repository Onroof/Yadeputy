import { QueryApiOptions } from '@client/shared/api-options';
import { inferQueryOutput, trpc } from '@client/shared/trpc';

export function useGetRating(
	params: Params,
	options?: QueryApiOptions<inferQueryOutput<'deputy.getRating'>>
) {
	const { data, ...state } = trpc.useQuery(
		['deputy.getRating', params],
		options
	);

	return { rating: data, ...state };
}

type Params = {
	deputy_id: string;
};
