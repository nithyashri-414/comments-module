import { Repository } from 'typeorm';
import { CommentRepositoryPort } from '../comment.repository';
import { CommentModel } from '../../../domain/comment.model';
import { CommentEntity } from './comment.entity';
export declare class CommentRelationalRepository implements CommentRepositoryPort {
    private readonly repo;
    constructor(repo: Repository<CommentEntity>);
    create(comment: Omit<CommentModel, 'id' | 'createdAt'>): Promise<CommentModel>;
    findAll(): Promise<CommentModel[]>;
    findByPostId(postId: string): Promise<CommentModel[]>;
}
