import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CommentModel } from './domain/comment.model';

@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  // CREATE COMMENT
  @Post()
  create(@Body() body: Omit<CommentModel, 'id' | 'createdAt'>) {
    return this.commentsService.createComment(body);
  }

  // GET ALL COMMENTS
  @Get()
  getAll() {
    return this.commentsService.getComments();
  }

  // GET COMMENTS BY POST ID
  @Get(':postId')
  getByPost(@Param('postId') postId: string) {
    return this.commentsService.getByPostId(postId);
  }
}
