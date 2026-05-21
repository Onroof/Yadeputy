import { trpc } from '@client/shared/trpc';
import { Routes } from '@shared/routes';

export function useSignOut() {
	const {
		mutateAsync: signOut,
		data,
		error,
		...state
	} = trpc.useMutation([`${Routes.Auth.root}${Routes.Auth.signOut}`]);

	return { signOut, data, error, state };
}
