import { Target } from './enums';

export const TARGET_MUTATION_NAME_MAP = new Map()
	.set(Target.deputy, 'deputy.leaveComment')
	.set(Target.assembly, 'assembly.leaveComment');

export const TARGET_QUERY_NAME_MAP = new Map()
	.set(Target.deputy, 'deputy.getComments')
	.set(Target.assembly, 'assembly.getComments');

export const TARGET_ID_NAME_MAP = new Map()
	.set(Target.deputy, 'deputy_id')
	.set(Target.assembly, 'assembly_id');
