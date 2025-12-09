import { Injectable } from '@nestjs/common';
import { CommentRepositoryPort } from './infrastructure/persistence/comment.repository';
import { CommentModel } from './domain/comment.model';

@Injectable()
export class CommentsService {
  constructor(private readonly commentRepo: CommentRepositoryPort) {}

  // CREATE COMMENT
  async createComment(data: Omit<CommentModel, 'id' | 'createdAt'>) {
    return this.commentRepo.create(data);
  }

  // GET ALL COMMENTS
  async getComments(): Promise<CommentModel[]> {
    return this.commentRepo.findAll();
  }

  // GET COMMENTS FOR ONE POST
  async getByPostId(postId: string): Promise<CommentModel[]> {
    return this.commentRepo.findByPostId(postId);
  }
}
