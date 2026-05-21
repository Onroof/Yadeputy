import { trpc } from '@client/shared/trpc';

export function useRate(params: Params) {
	const { deputy_id: deputy_id } = params;

	const trpcContext = trpc.useContext();

	const { mutate, ...state } = trpc.useMutation(['deputy.vote'], {
		async onSuccess() {
			await Promise.all([
				trpcContext.refetchQueries(['deputy.getMyVote', { deputy_id }]),
				trpcContext.refetchQueries(['deputy.getRating', { deputy_id }]),
				trpcContext.refetchQueries([
					'deputy.getRatingDetails',
					{ deputy_id },
				]),
			]);
		},
	});

	return { rate: (value: number) => mutate({ deputy_id, value }), state };
}

type Params = {
	deputy_id: string;
};
