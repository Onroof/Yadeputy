import { trpc } from '@client/shared/trpc';
import { NewCommentField } from '@client/entities/comment';
import {
	TARGET_QUERY_NAME_MAP,
	TARGET_MUTATION_NAME_MAP,
	TARGET_ID_NAME_MAP,
} from './constants';
import { Target } from './enums';
import { Props } from './types';

export function LeaveCommentBlock(props: Props) {
	const { target, targetId, onSubmitted } = props;
	const trpcContext = trpc.useContext();

	const queryName = TARGET_QUERY_NAME_MAP.get(target);
	const mutationName = TARGET_MUTATION_NAME_MAP.get(target);
	const targetIdName = TARGET_ID_NAME_MAP.get(target);

	const { mutate: leaveComment } = trpc.useMutation([mutationName], {
		onSuccess() {
			trpcContext.invalidateQueries([
				queryName,
				{ [targetIdName]: targetId },
			]);
		},
	});

	const onSubmit = (message: string) => {
		leaveComment({
			[targetIdName]: targetId,
			message: message,
		});
		onSubmitted?.();
	};

	return <NewCommentField onSubmit={onSubmit} />;
}

LeaveCommentBlock.Target = Target;
