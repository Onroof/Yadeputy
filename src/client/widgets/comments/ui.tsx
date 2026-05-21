import React from 'react';
import { LeaveCommentBlock } from '@client/features/leave-comment';
import { Target, View } from './enums';
import { Header } from './components/header';
import { useCurrentUser } from '@client/entities/current-user';
import { Loader } from '@ui-kit/loader';
import { CommentCard } from '@client/entities/comment';
import {
	TARGET_COMMENTS_QUERY_MAP,
	TARGET_LEAVE_COMMENT_TARGET_MAP,
} from './constants';

export function Comments(props: Props) {
	const { className, target, targetId } = props;

	const user = useCurrentUser((state) => state.user);
	const [view, setView] = React.useState(View.AllComments);

	const { comments, state } = TARGET_COMMENTS_QUERY_MAP.get(target)?.(
		targetId
	) || { state: {} };

	React.useEffect(() => {
		if (state.isLoading) {
			setView(View.Loading);
		}
	}, [state.isLoading]);

	function goToNewCommentView() {
		if (!user) {
			return;
		}

		setView(View.NewComment);
	}

	function goToAllCommentsView() {
		setView(View.AllComments);
	}

	switch (view) {
		case View.NewComment: {
			return (
				<section className={className}>
					<Header
						title="Комментарии"
						onButtonClick={goToAllCommentsView}
						buttonLabel="Отменить"
					/>
					<LeaveCommentBlock
						target={TARGET_LEAVE_COMMENT_TARGET_MAP.get(target)}
						targetId={targetId}
						onSubmitted={goToAllCommentsView}
					/>
				</section>
			);
		}
		case View.Loading: {
			return (
				<section className={className}>
					<Header
						title="Комментарии"
						onButtonClick={goToAllCommentsView}
						buttonLabel="Оставить комментарий"
					/>
					<main className="w-full h-full flex justify-center items-center">
						<Loader />
					</main>
				</section>
			);
		}
		case View.AllComments: {
			if (comments?.length) {
				return (
					<section className={className}>
						<Header
							title="Комментарии"
							onButtonClick={goToNewCommentView}
							buttonLabel="Оставить комментарий"
						/>
						<main className="w-full h-full flex justify-center items-center flex-col gap-6">
							{comments.map((comment) => (
								<CommentCard
									key={comment.id}
									comment={comment}
								/>
							))}
						</main>
					</section>
				);
			} else {
				return (
					<section className={className}>
						<Header
							title="Комментарии"
							onButtonClick={goToNewCommentView}
							buttonLabel="Оставить комментарий"
						/>
						<main className="w-full h-full flex justify-center items-center">
							<p>Комментарии не найдены</p>
						</main>
					</section>
				);
			}
		}
	}
}

Comments.Target = Target;

type Props = {
	className?: string;
	target: Target;
	targetId: string;
};
