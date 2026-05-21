import { trpc } from '@client/shared/trpc';
import { Routes } from '@shared/routes';

export function useRefreshAuth() {
	const {
		mutateAsync: refreshAuth,
		data,
		error,
		...state
	} = trpc.useMutation([`${Routes.Auth.root}${Routes.Auth.refreshAuth}`]);

	return { refreshAuth, data, error, state };
}
