import { CommentModel } from '../../../domain/comment.model';
import { CommentDocumentClass } from './comment.schema';

export class CommentDocumentMapper {
  static toDomain(doc: any): CommentModel {
    return new CommentModel({
      id: doc._id.toString(),
      postId: doc.postId,
      author: doc.author,
      content: doc.content,
      createdAt: doc.createdAt,
    });
  }

  static toPersistence(comment: Omit<CommentModel, 'id' | 'createdAt'>) {
    return {
      postId: comment.postId,
      author: comment.author,
      content: comment.content,
    };
  }
}
