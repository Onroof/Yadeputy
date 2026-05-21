import { commentApi } from '@client/entities/comment';
import { LeaveCommentBlock } from '@client/features/leave-comment';
import { CommentDTO } from '@shared/dtos/comment';
import { Target } from './enums';

export const TARGET_LEAVE_COMMENT_TARGET_MAP = new Map()
	.set(Target.Assembly, LeaveCommentBlock.Target.assembly)
	.set(Target.Deputy, LeaveCommentBlock.Target.deputy);

export const TARGET_COMMENTS_QUERY_MAP = new Map<
	Target,
	(targetId: string) => {
		comments: CommentDTO[];
		state: ReturnType<typeof commentApi.useGetCommentsOfDeputy>['state'];
	}
>()
	.set(Target.Deputy, (targetId: string) =>
		commentApi.useGetCommentsOfDeputy({ deputy_id: targetId })
	)
	.set(Target.Assembly, (targetId: string) =>
		commentApi.useGetCommentsOfAssembly({ assembly_id: targetId })
	);
