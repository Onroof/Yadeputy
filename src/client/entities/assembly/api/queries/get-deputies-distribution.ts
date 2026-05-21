import { QueryApiOptions } from '@client/shared/api-options';
import { inferQueryOutput, trpc } from '@client/shared/trpc';

export function useGetDeputiesDistribution(
	params: Params,
	options?: QueryApiOptions<inferQueryOutput<'assembly.getDistribution'>>
) {
	const { data = {}, ...state } = trpc.useQuery(
		['assembly.getDistribution', params],
		options
	);

	return { distribution: data, ...state };
}

type Params = {
	assembly_id: string;
};
