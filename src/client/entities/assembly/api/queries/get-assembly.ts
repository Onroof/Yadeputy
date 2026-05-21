import { trpc } from '@client/shared/trpc';

export function useGetAssembly(params: Params) {
	const { data: assembly, ...state } = trpc.useQuery([
		'assembly.getById',
		{ id: params.assembly_id },
	]);

	return { assembly, state };
}

type Params = {
	assembly_id: string;
};
