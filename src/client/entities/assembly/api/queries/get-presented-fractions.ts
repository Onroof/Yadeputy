import { QueryApiOptions } from '@client/shared/api-options';
import { inferQueryOutput, trpc } from '@client/shared/trpc';

export function useGetPresentedFractions(
	params: Params,
	options?: QueryApiOptions<inferQueryOutput<'assembly.getFractions'>>
) {
	const { data, ...state } = trpc.useQuery(
		['assembly.getFractions', params],
		options
	);

	return { fractions: data, ...state };
}

type Params = {
	assembly_id: string;
};
