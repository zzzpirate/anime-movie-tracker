import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Comment } from './entities/comment.entity';
import { CreateCommentDto } from './dto/create-comment.dto';

@Injectable()
export class CommentsService {
  constructor(
    @InjectRepository(Comment)
    private commentRepository: Repository<Comment>,
  ) {}

  async findAll() {
    return this.commentRepository.find({
      relations: ['user', 'review', 'show', 'parentComment', 'replies'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByReview(reviewId: number) {
    return this.commentRepository.find({
      where: { reviewId },
      relations: ['user', 'parentComment', 'replies'],
      order: { createdAt: 'ASC' },
    });
  }

  async findByShow(showId: number) {
    return this.commentRepository.find({
      where: { showId },
      relations: ['user', 'parentComment', 'replies'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number) {
    const comment = await this.commentRepository.findOne({
      where: { id },
      relations: ['user', 'review', 'show', 'parentComment', 'replies', 'replies.user'],
    });

    if (!comment) {
      throw new NotFoundException(`Comment with ID ${id} not found`);
    }

    return comment;
  }

  async create(userId: number, createCommentDto: CreateCommentDto) {
    const comment = this.commentRepository.create({
      userId,
      ...createCommentDto,
    });

    return this.commentRepository.save(comment);
  }

  async update(id: number, userId: number, updateCommentDto: Partial<CreateCommentDto>) {
    const comment = await this.commentRepository.findOne({ where: { id } });

    if (!comment) {
      throw new NotFoundException(`Comment with ID ${id} not found`);
    }

    if (comment.userId !== userId) {
      throw new ForbiddenException('You can only update your own comments');
    }

    Object.assign(comment, updateCommentDto);
    return this.commentRepository.save(comment);
  }

  async remove(id: number, userId: number) {
    const comment = await this.commentRepository.findOne({ where: { id } });

    if (!comment) {
      throw new NotFoundException(`Comment with ID ${id} not found`);
    }

    if (comment.userId !== userId) {
      throw new ForbiddenException('You can only delete your own comments');
    }

    // Soft delete - mark as deleted instead of removing
    comment.deleted = true;
    comment.body = '[This comment has been deleted]';
    await this.commentRepository.save(comment);
    
    return { message: 'Comment deleted successfully' };
  }

  async getReplies(parentCommentId: number) {
    return this.commentRepository.find({
      where: { parentCommentId },
      relations: ['user', 'replies'],
      order: { createdAt: 'ASC' },
    });
  }
}
