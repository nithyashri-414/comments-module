import { CommentModel } from '../../../domain/comment.model';
export declare class CommentDocumentMapper {
    static toDomain(doc: any): CommentModel;
    static toPersistence(comment: Omit<CommentModel, 'id' | 'createdAt'>): {
        postId: string;
        author: string;
        content: string;
    };
}
