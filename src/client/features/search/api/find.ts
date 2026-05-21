import { trpc } from '@client/shared/trpc';
import { Routes } from '@shared/routes';

export function useSearch(query: string, options?: Options) {
	const { data, ...state } = trpc.useQuery(
		[`${Routes.Deputy.root}${Routes.Deputy.find}`, query],
		{
			enabled: options?.enabled || false,
			refetchOnWindowFocus: false,
		}
	);

	return { data, state };
}

type Options = {
	enabled: boolean;
};
