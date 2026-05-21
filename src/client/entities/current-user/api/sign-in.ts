import { trpc } from '@client/shared/trpc';
import { Routes } from '@shared/routes';

export function useSignIn() {
	const {
		mutateAsync: signIn,
		data,
		error,
		...state
	} = trpc.useMutation([`${Routes.Auth.root}${Routes.Auth.signIn}`]);

	return {
		signIn,
		data,
		error,
		state,
	};
}
