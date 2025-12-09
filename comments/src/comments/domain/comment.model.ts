export class CommentModel {
  id?: string;
  postId: string;
  author: string;
  content: string;
  createdAt?: Date;

  constructor(partial: Partial<CommentModel>) {
    Object.assign(this, partial);
  }
}
