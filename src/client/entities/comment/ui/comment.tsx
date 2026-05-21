import {formatDate, unescapeComment} from '../lib';
import {Comment} from '../model';

export function CommentCard(props: Props) {
	const {comment} = props;

	return (
		<article key={comment.id} className='border-ghost border-2 rounded-xl p-6 w-full h-fit'>
			<header className='flex justify-between mb-3'>
				<p className='text-l text-primary font-semibold'>От: {comment.author_name}</p>
				<p className='text-l text-primary font-semibold'>
					{formatDate(comment.created_at)}
				</p>
			</header>
			<p>
				{unescapeComment(comment.message)}
			</p>
		</article>
	)
}

type Props = {
	comment: Comment;
}
