import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/users/entities/entity';

export enum ModerationStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  FLAGGED = 'flagged',
}

export enum ContentType {
  REVIEW = 'review',
  COMMENT = 'comment',
  SHOW = 'show',
  CLUB = 'club',
  USER_PROFILE = 'user_profile',
}

@Entity('moderation_queue')
export class ModerationQueue {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'enum',
    enum: ContentType,
  })
  contentType: ContentType;

  @Column({ name: 'content_id' })
  contentId: number;

  @Column({ name: 'reported_by_user_id', nullable: true })
  reportedByUserId: number;

  @Column({ name: 'content_author_id' })
  contentAuthorId: number;

  @Column({
    type: 'enum',
    enum: ModerationStatus,
    default: ModerationStatus.PENDING,
  })
  status: ModerationStatus;

  @Column({ type: 'text', nullable: true })
  reportReason: string;

  @Column({ name: 'moderator_user_id', nullable: true })
  moderatorUserId: number;

  @Column({ type: 'text', nullable: true })
  moderatorNotes: string;

  @Column({ type: 'jsonb', nullable: true })
  contentSnapshot: Record<string, any>;

  @Column({ type: 'int', default: 1 })
  reportCount: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @Column({ name: 'moderated_at', type: 'timestamptz', nullable: true })
  moderatedAt: Date;

  // Relations
  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'reported_by_user_id' })
  reportedByUser: User;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'content_author_id' })
  contentAuthor: User;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'moderator_user_id' })
  moderator: User;
}
