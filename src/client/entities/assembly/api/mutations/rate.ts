import { trpc } from '@client/shared/trpc';

export function useRate(params: Params) {
	const { assembly_id } = params;

	const trpcContext = trpc.useContext();

	const { mutate, ...state } = trpc.useMutation(['assembly.vote'], {
		async onSuccess() {
			await Promise.all([
				trpcContext.refetchQueries([
					'assembly.getMyVote',
					{ assembly_id },
				]),
				trpcContext.refetchQueries([
					'assembly.getRating',
					{ assembly_id },
				]),
				trpcContext.refetchQueries([
					'assembly.getRatingDetails',
					{ assembly_id },
				]),
			]);
		},
	});

	return { rate: (value: number) => mutate({ value, assembly_id }), state };
}

type Params = {
	assembly_id: string;
};
