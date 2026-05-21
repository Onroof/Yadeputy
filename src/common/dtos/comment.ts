type CommentCore = {
	id: string;
	replies: CommentCore[];
	message: string;
	author_name: string;
	author_id: string;
	created_at: Date;
};

export type AssemblyCommentDTO = CommentCore & {
	assembly_id: string;
};

export type DeputyCommentDTO = CommentCore & {
	deputy_id: string;
};

export type CommentDTO = DeputyCommentDTO | AssemblyCommentDTO;
