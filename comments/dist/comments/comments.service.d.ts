import { CommentRepositoryPort } from './infrastructure/persistence/comment.repository';
import { CommentModel } from './domain/comment.model';
export declare class CommentsService {
    private readonly commentRepo;
    constructor(commentRepo: CommentRepositoryPort);
    createComment(data: Omit<CommentModel, 'id' | 'createdAt'>): Promise<CommentModel>;
    getComments(): Promise<CommentModel[]>;
    getByPostId(postId: string): Promise<CommentModel[]>;
}
