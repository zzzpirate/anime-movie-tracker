import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  Unique,
} from 'typeorm';
import { Show } from './show.entity';
import { Episode } from './episode.entity';

@Entity('seasons')
@Unique(['showId', 'seasonNumber'])
export class Season {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'show_id' })
  showId: number;

  @Column({ name: 'season_number' })
  seasonNumber: number;

  @Column({ type: 'text', nullable: true })
  title: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  // Relations
  @ManyToOne(() => Show, (show) => show.seasons, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'show_id' })
  show: Show;

  @OneToMany(() => Episode, (episode) => episode.season, { cascade: true })
  episodes: Episode[];
}
