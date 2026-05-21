import { QueryApiOptions } from '@client/shared/api-options';
import { inferQueryOutput, trpc } from '@client/shared/trpc';

export function useGetDeputies(
	params: Params,
	options?: QueryApiOptions<inferQueryOutput<'deputy.getOfAssembly'>>
) {
	const { assembly_id } = params;
	const { data: deputies, ...state } = trpc.useQuery(
		['deputy.getOfAssembly', { assemblyId: assembly_id }],
		options
	);

	return { deputies, ...state };
}

type Params = {
	assembly_id: string;
};
