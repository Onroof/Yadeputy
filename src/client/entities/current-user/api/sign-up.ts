import { trpc } from '@client/shared/trpc';
import { Routes } from '@shared/routes';

export function useSignUp() {
	const {
		mutateAsync: signUp,
		data,
		error,
		...state
	} = trpc.useMutation([`${Routes.Auth.root}${Routes.Auth.signUp}`]);

	return { signUp, data, error, state };
}
