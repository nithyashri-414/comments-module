import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CommentDocument = HydratedDocument<CommentDocumentClass>;

@Schema({ timestamps: true })
export class CommentDocumentClass {
  @Prop()
  postId: string;

  @Prop()
  author: string;

  @Prop()
  content: string;
}

export const CommentSchema = SchemaFactory.createForClass(CommentDocumentClass);
