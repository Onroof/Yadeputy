import { Comment } from '@prisma/client';
import { DeputyCommentDTO } from '@shared/dtos/comment';
export class DeputyCommentsMapper {
	public static mapToDTO(params: {
		comment: Comment;
		author_name: string;
		replies: Comment[];
		deputy_id: string;
	}): DeputyCommentDTO {
		const { comment, deputy_id, author_name } = params;

		return {
			...comment,
			replies: [],
			author_name,
			deputy_id,
		};
	}
}
