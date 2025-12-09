import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { CommentRepositoryPort } from '../comment.repository';
import { CommentModel } from '../../../domain/comment.model';
import { CommentEntity } from './comment.entity';
import { CommentRelationalMapper } from './comment-relational.mapper';

@Injectable()
export class CommentRelationalRepository implements CommentRepositoryPort {
  constructor(
    @InjectRepository(CommentEntity)
    private readonly repo: Repository<CommentEntity>,
  ) {}

  async create(
  comment: Omit<CommentModel, 'id' | 'createdAt'>
): Promise<CommentModel> {
  const entity = this.repo.create(comment);    // create single entity
  const saved = await this.repo.save(entity);  // save returns single item
  return CommentRelationalMapper.toDomain(saved);
}

  async findAll(): Promise<CommentModel[]> {
    const rows = await this.repo.find({ order: { createdAt: 'DESC' } });
    return rows.map((row) => CommentRelationalMapper.toDomain(row));
  }

  async findByPostId(postId: string): Promise<CommentModel[]> {
    const rows = await this.repo.find({
      where: { postId },
      order: { createdAt: 'DESC' },
    });
    return rows.map((row) => CommentRelationalMapper.toDomain(row));
  }
}
