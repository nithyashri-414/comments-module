import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { CommentsController } from './comments.controller';
import { CommentsService } from './comments.service';

import { CommentRepositoryPort } from './infrastructure/persistence/comment.repository';
import { CommentDocumentRepository } from './infrastructure/persistence/document/comment-document.repository';

import { CommentDocumentClass, CommentSchema } from './infrastructure/persistence/document/comment.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: CommentDocumentClass.name,
        schema: CommentSchema,
      },
    ]),
  ],
  controllers: [CommentsController],
  providers: [
    CommentsService,
    {
      provide: CommentRepositoryPort,
      useClass: CommentDocumentRepository,
    },
  ],
  exports: [CommentRepositoryPort],
})
export class CommentsModule {}
