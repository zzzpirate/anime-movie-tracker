import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/entity';
import { Review } from '../../reviews/entities/review.entity';
import { Show } from '../../shows/entities/show.entity';
import { Episode } from '../../shows/entities/episode.entity';

@Entity('comments')
export class Comment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id' })
  userId: number;

  @Column({ name: 'parent_comment_id', nullable: true })
  parentCommentId: number;

  @Column({ name: 'review_id', nullable: true })
  reviewId: number;

  @Column({ name: 'show_id', nullable: true })
  showId: number;

  @Column({ name: 'episode_id', nullable: true })
  episodeId: number;

  @Column({ type: 'text', nullable: true })
  body: string;

  @Column({ default: false })
  spoiler: boolean;

  @Column({ default: false })
  deleted: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'edited_at' })
  editedAt: Date;

  // Relations
  @ManyToOne(() => User, (user) => user.comments)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Comment, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'parent_comment_id' })
  parentComment: Comment;

  @OneToMany(() => Comment, (comment) => comment.parentComment)
  replies: Comment[];

  @ManyToOne(() => Review, (review) => review.comments, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'review_id' })
  review: Review;

  @ManyToOne(() => Show)
  @JoinColumn({ name: 'show_id' })
  show: Show;

  @ManyToOne(() => Episode)
  @JoinColumn({ name: 'episode_id' })
  episode: Episode;
}
