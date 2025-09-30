import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Club } from '../../clubs/entities/club.entity';
import { Show } from '../../shows/entities/show.entity';
import { Episode } from '../../shows/entities/episode.entity';
import { User } from '../../users/entities/entity';
import { PollVote } from './poll-vote.entity';

@Entity('polls')
export class Poll {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'club_id' })
  clubId: number;

  @Column({ name: 'show_id', nullable: true })
  showId: number;

  @Column({ name: 'episode_id', nullable: true })
  episodeId: number;

  @Column({ type: 'text' })
  question: string;

  @Column({ type: 'jsonb' })
  options: Record<string, any>;

  @Column({ type: 'jsonb', default: {} })
  meta: Record<string, any>;

  @Column({ type: 'jsonb', default: {} })
  settings: Record<string, any>;

  @Column({ name: 'created_by' })
  createdBy: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'expires_at', type: 'timestamptz', nullable: true })
  expiresAt: Date;

  // Relations
  @ManyToOne(() => Club, (club) => club.polls, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'club_id' })
  club: Club;

  @ManyToOne(() => Show)
  @JoinColumn({ name: 'show_id' })
  show: Show;

  @ManyToOne(() => Episode)
  @JoinColumn({ name: 'episode_id' })
  episode: Episode;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'created_by' })
  creator: User;

  @OneToMany(() => PollVote, (vote) => vote.poll, { cascade: true })
  votes: PollVote[];
}
