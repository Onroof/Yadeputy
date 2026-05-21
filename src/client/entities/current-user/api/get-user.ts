import { QueryApiOptions } from '@client/shared/api-options';
import { inferQueryOutput, trpc } from '@client/shared/trpc';
import { Routes } from '@shared/routes';
import { useRefreshAuth } from './refresh-auth';

export function useGetUser(
	options: QueryApiOptions<inferQueryOutput<'auth.getUser'>>
) {
	const trpcContext = trpc.useContext();
	const { refreshAuth } = useRefreshAuth();

	const { data: user, ...state } = trpc.useQuery(
		[`${Routes.Auth.root}${Routes.Auth.getUser}`],
		{
			...options,
			onSuccess(success) {
				options?.onSuccess?.(success);
			},
			async onError(error) {
				console.log('ERROR ON GETTING USER', error.data);
				if (error.data?.code === 'PRECONDITION_FAILED') {
					try {
						console.log('Attempting to refresh authorization');
						await refreshAuth();
						trpcContext.invalidateQueries(['auth.getUser']);
					} catch {
						console.log(
							'Failed to refresh authorization. Session expired'
						);
					}
				}
			},
		}
	);

	return { user, state };
}
