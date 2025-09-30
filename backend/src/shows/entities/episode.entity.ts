import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';
import { Season } from './season.entity';
import { Show } from './show.entity';

@Entity('episodes')
@Unique(['seasonId', 'episodeNumber'])
export class Episode {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'season_id' })
  seasonId: number;

  @Column({ name: 'show_id' })
  showId: number;

  @Column({ name: 'episode_number' })
  episodeNumber: number;

  @Column({ type: 'text', nullable: true })
  title: string;

  @Column({ name: 'air_date', type: 'timestamptz', nullable: true })
  airDate: Date;

  @Column({ nullable: true })
  runtime: number;

  @Column({ type: 'text', nullable: true })
  overview: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  // Relations
  @ManyToOne(() => Season, (season) => season.episodes, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'season_id' })
  season: Season;

  @ManyToOne(() => Show, (show) => show.episodes, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'show_id' })
  show: Show;
}
