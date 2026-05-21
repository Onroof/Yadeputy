import { assemblyApi } from '@client/entities/assembly';
import { deputyApi } from '@client/entities/deputy';
import { Target } from './enums';

export const VOTE_VALUES = [1, 2, 3, 4, 5];

export const TARGET_MUTATION_MAP = new Map()
	.set(Target.Deputy, (target_id: string) =>
		deputyApi.useRate({ deputy_id: target_id })
	)
	.set(Target.Assembly, (target_id: string) =>
		assemblyApi.useRate({ assembly_id: target_id })
	);
export const TARGET_USER_RATING_QUERY_MAP = new Map()
	.set(Target.Deputy, (target_id: string) =>
		deputyApi.useGetCurrentUserRate({ deputy_id: target_id })
	)
	.set(Target.Assembly, (target_id: string) =>
		assemblyApi.useGetCurrentUserRate({ assembly_id: target_id })
	);
