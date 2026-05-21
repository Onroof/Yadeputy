import { Comment } from '@prisma/client';
import { AssemblyCommentDTO } from '@shared/dtos/comment';

export class AssemblyCommentsMapper {
	public static mapToDTO(params: {
		comment: Comment;
		author_name: string;
		replies: Comment[];
		assembly_id: string;
	}): AssemblyCommentDTO {
		const { comment, assembly_id, author_name } = params;

		return {
			...comment,
			replies: [],
			author_name,
			assembly_id,
		};
	}
}
