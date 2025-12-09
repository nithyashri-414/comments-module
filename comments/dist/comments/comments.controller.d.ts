import { CommentsService } from './comments.service';
import { CommentModel } from './domain/comment.model';
export declare class CommentsController {
    private readonly commentsService;
    constructor(commentsService: CommentsService);
    create(body: Omit<CommentModel, 'id' | 'createdAt'>): Promise<CommentModel>;
    getAll(): Promise<CommentModel[]>;
    getByPost(postId: string): Promise<CommentModel[]>;
}
