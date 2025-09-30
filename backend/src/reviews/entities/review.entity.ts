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
import { Show } from '../../shows/entities/show.entity';
import { Episode } from '../../shows/entities/episode.entity';
import { Comment } from '../../comments/entities/comment.entity';

export enum ReviewVisibility {
  PUBLIC = 'public',
  PRIVATE = 'private',
  CLUB_ONLY = 'club-only',
}

@Entity('reviews')
export class Review {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id' })
  userId: number;

  @Column({ name: 'show_id' })
  showId: number;

  @Column({ name: 'episode_id', nullable: true })
  episodeId: number;

  @Column({ nullable: true, type: 'int' })
  rating: number;

  @Column({ type: 'text', nullable: true })
  body: string;

  @Column({ default: false })
  spoiler: boolean;

  @Column({
    type: 'enum',
    enum: ReviewVisibility,
    default: ReviewVisibility.PUBLIC,
  })
  visibility: ReviewVisibility;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'edited_at' })
  editedAt: Date;

  // Relations
  @ManyToOne(() => User, (user) => user.reviews)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Show, (show) => show.reviews)
  @JoinColumn({ name: 'show_id' })
  show: Show;

  @ManyToOne(() => Episode)
  @JoinColumn({ name: 'episode_id' })
  episode: Episode;

  @OneToMany(() => Comment, (comment) => comment.review, { cascade: true })
  comments: Comment[];
}
