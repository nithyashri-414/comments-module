import { CommentModel } from '../../domain/comment.model';

export abstract class CommentRepositoryPort {
  abstract create(
    comment: Omit<CommentModel, 'id' | 'createdAt'>
  ): Promise<CommentModel>;

  abstract findAll(): Promise<CommentModel[]>;

  abstract findByPostId(postId: string): Promise<CommentModel[]>;
}
