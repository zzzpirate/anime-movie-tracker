import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';
import { User } from '../../users/entities/entity';
import { Show } from '../../shows/entities/show.entity';

export enum WatchStatus {
  ALL = 'All',
  WATCHING = 'Watching',
  COMPLETED = 'Completed',
  ON_HOLD = 'On Hold',
  DROPPED = 'Dropped',
  PLAN_TO_WATCH = 'Plan to Watch',
}

export enum WatchlistPrivacy {
  PRIVATE = 'private',
  FRIENDS = 'friends',
  PUBLIC = 'public',
  CLUB = 'club',
}

@Entity('user_watchlist')
@Unique(['userId', 'showId'])
export class Watchlist {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id' })
  userId: number;

  @Column({ name: 'show_id' })
  showId: number;

  @Column({
    type: 'enum',
    enum: WatchStatus,
  })
  status: WatchStatus;

  @Column({ nullable: true, type: 'int' })
  score: number;

  @Column({
    type: 'jsonb',
    default: { episodes_watched: 0 },
  })
  progress: Record<string, any>;

  @Column({
    type: 'enum',
    enum: WatchlistPrivacy,
    default: WatchlistPrivacy.PRIVATE,
  })
  privacy: WatchlistPrivacy;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  // Relations
  @ManyToOne(() => User, (user) => user.watchlists, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Show, (show) => show.watchlists, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'show_id' })
  show: Show;
}
