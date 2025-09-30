import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/users/entities/entity';
import { Episode } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/shows/entities/episode.entity';

export enum ReminderMethod {
  PUSH = 'push',
  EMAIL = 'email',
  CALENDAR = 'calendar',
}

@Entity('reminders')
export class Reminder {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id' })
  userId: number;

  @Column({ name: 'episode_id' })
  episodeId: number;

  @Column({ name: 'remind_at', type: 'timestamptz' })
  remindAt: Date;

  @Column({ length: 50, nullable: true })
  timezone: string;

  @Column({
    type: 'enum',
    enum: ReminderMethod,
    nullable: true,
  })
  method: ReminderMethod;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'sent_at', type: 'timestamptz', nullable: true })
  sentAt: Date;

  // Relations
  @ManyToOne(() => User, (user) => user.reminders, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Episode, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'episode_id' })
  episode: Episode;
}
