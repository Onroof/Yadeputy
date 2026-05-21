import { QueryApiOptions } from '@client/shared/api-options';
import { inferQueryOutput, trpc } from '@client/shared/trpc';

export function useGetDetailedRating(
	params: Params,
	options?: QueryApiOptions<inferQueryOutput<'deputy.getRatingDetails'>>
) {
	const { data, ...state } = trpc.useQuery(
		['deputy.getRatingDetails', params],
		options
	);
	return { ratingDetails: data, ...state };
}

type Params = {
	deputy_id: string;
};
