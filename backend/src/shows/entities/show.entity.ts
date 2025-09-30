import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { Season } from './season.entity';
import { Episode } from './episode.entity';
import { Tag } from './tag.entity';
import { Watchlist } from '../../watchlist/entities/watchlist.entity';
import { Review } from '../../reviews/entities/review.entity';

export enum ShowType {
  ANIME = 'anime',
  TV = 'tv',
  MOVIE = 'movie',
}

export enum ShowStatus {
  ONGOING = 'ongoing',
  FINISHED = 'finished',
}

@Entity('shows')
export class Show {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'tmdb_id', unique: true, nullable: true })
  tmdbId: number;

  @Column({ type: 'text' })
  title: string;

  @Column({ name: 'alt_titles', type: 'jsonb', nullable: true })
  altTitles: Record<string, any>;

  @Column({
    type: 'enum',
    enum: ShowType,
  })
  type: ShowType;

  @Column({ name: 'poster_url', nullable: true })
  posterUrl: string;

  @Column({ name: 'backdrop_url', nullable: true })
  backdropUrl: string;

  @Column({ type: 'text', nullable: true })
  synopsis: string;

  @Column({ name: 'release_year', nullable: true })
  releaseYear: number;

  @Column({ length: 10, nullable: true })
  language: string;

  @Column({
    type: 'enum',
    enum: ShowStatus,
    default: ShowStatus.FINISHED,
  })
  status: ShowStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  // Relations
  @OneToMany(() => Season, (season) => season.show, { cascade: true })
  seasons: Season[];

  @OneToMany(() => Episode, (episode) => episode.show)
  episodes: Episode[];

  @ManyToMany(() => Tag)
  @JoinTable({
    name: 'show_tags',
    joinColumn: { name: 'show_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'tag_id', referencedColumnName: 'id' },
  })
  tags: Tag[];

  @OneToMany(() => Watchlist, (watchlist) => watchlist.show)
  watchlists: Watchlist[];

  @OneToMany(() => Review, (review) => review.show)
  reviews: Review[];
}
