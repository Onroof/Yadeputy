import { assemblyApi } from '@client/entities/assembly';
import { deputyApi } from '@client/entities/deputy';
import { VoteSelect } from '@client/features/vote-select';
import { Target } from './enums';

export const TARGET_RATING_QUERY_MAP = new Map()
	.set(Target.Assembly, (targetId: string) =>
		assemblyApi.useGetRating({ assembly_id: targetId })
	)
	.set(Target.Deputy, (targetId: string) =>
		deputyApi.useGetRating({ deputy_id: targetId })
	);

export const TARGET_RATING_DETAILS_QUERY_MAP = new Map()
	.set(Target.Assembly, (targetId: string) =>
		assemblyApi.useGetDetailedRating({ assembly_id: targetId })
	)
	.set(Target.Deputy, (targetId: string) =>
		deputyApi.useGetDetailedRating({ deputy_id: targetId })
	);

export const TARGET_VOTE_TARGET_MAP = new Map()
	.set(Target.Assembly, VoteSelect.Target.Assembly)
	.set(Target.Deputy, VoteSelect.Target.Deputy);
