import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';
import { Poll } from './poll.entity';
import { User } from '../../users/entities/entity';

@Entity('poll_votes')
@Unique(['pollId', 'userId'])
export class PollVote {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'poll_id' })
  pollId: number;

  @Column({ name: 'user_id' })
  userId: number;

  @Column({ name: 'option_ids', type: 'text', array: true })
  optionIds: string[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  // Relations
  @ManyToOne(() => Poll, (poll) => poll.votes, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'poll_id' })
  poll: Poll;

  @ManyToOne(() => User, (user) => user.pollVotes, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;
}
