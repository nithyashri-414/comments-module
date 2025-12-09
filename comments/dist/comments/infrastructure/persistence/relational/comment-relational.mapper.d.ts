import { CommentModel } from '../../../domain/comment.model';
import { CommentEntity } from './comment.entity';
export declare class CommentRelationalMapper {
    static toDomain(entity: CommentEntity): CommentModel;
    static toPersistence(dto: Omit<CommentModel, 'id' | 'createdAt'>): Partial<CommentEntity>;
}
