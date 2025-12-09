import { CommentModel } from '../../../domain/comment.model';
import { CommentEntity } from './comment.entity';

export class CommentRelationalMapper {
  static toDomain(entity: CommentEntity): CommentModel {
    return new CommentModel({
      id: entity.id,
      postId: entity.postId,
      author: entity.author,
      content: entity.content,
      createdAt: entity.createdAt,
    });
  }

  static toPersistence(dto: Omit<CommentModel, 'id' | 'createdAt'>): Partial<CommentEntity> {
    return {
      postId: dto.postId,
      author: dto.author,
      content: dto.content,
    };
  }
}
