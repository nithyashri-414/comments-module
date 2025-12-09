import { IsOptional, IsString } from 'class-validator';

export class QueryCommentDto {
  @IsOptional() @IsString()
  postId?: string;

  @IsOptional() @IsString()
  author?: string;
}
