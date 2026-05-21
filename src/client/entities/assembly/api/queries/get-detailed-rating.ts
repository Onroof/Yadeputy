import { QueryApiOptions } from '@client/shared/api-options';
import { inferQueryOutput, trpc } from '@client/shared/trpc';

export function useGetDetailedRating(
	params: Params,
	options?: QueryApiOptions<inferQueryOutput<'assembly.getRatingDetails'>>
) {
	const { data, ...state } = trpc.useQuery(
		['assembly.getRatingDetails', params],
		options
	);
	return { ratingDetails: data, ...state };
}

type Params = {
	assembly_id: string;
};
