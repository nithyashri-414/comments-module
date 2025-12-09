import { Model } from 'mongoose';
import { CommentRepositoryPort } from '../comment.repository';
import { CommentModel } from '../../../domain/comment.model';
import { CommentDocument } from './comment.schema';
export declare class CommentDocumentRepository implements CommentRepositoryPort {
    private readonly model;
    constructor(model: Model<CommentDocument>);
    create(comment: Omit<CommentModel, 'id' | 'createdAt'>): Promise<CommentModel>;
    findAll(): Promise<CommentModel[]>;
    findByPostId(postId: string): Promise<CommentModel[]>;
}
