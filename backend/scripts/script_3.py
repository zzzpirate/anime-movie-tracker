# Create User Entity
user_entity = """import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import { Watchlist } from '../../watchlist/entities/watchlist.entity';
import { Review } from '../../reviews/entities/review.entity';
import { Comment } from '../../comments/entities/comment.entity';
import { ClubMember } from '../../clubs/entities/club-member.entity';
import { PollVote } from '../../polls/entities/poll-vote.entity';
import { Reminder } from '../../reminders/entities/reminder.entity';

export enum UserRole {
  USER = 'user',
  MODERATOR = 'moderator',
  ADMIN = 'admin',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, length: 50 })
  username: string;

  @Column({ unique: true, length: 255 })
  email: string;

  @Column({ name: 'hashed_password', length: 255 })
  @Exclude()
  hashedPassword: string;

  @Column({ name: 'display_name', length: 100, nullable: true })
  displayName: string;

  @Column({ name: 'avatar_url', nullable: true })
  avatarUrl: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.USER,
  })
  role: UserRole;

  @Column({ length: 50, default: 'UTC' })
  timezone: string;

  @Column({ length: 10, default: 'auto' })
  theme: string;

  @Column({ type: 'text', nullable: true })
  bio: string;

  @Column({ type: 'jsonb', default: {} })
  settings: Record<string, any>;

  @Column({ name: 'is_active', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'last_login', type: 'timestamptz', nullable: true })
  lastLogin: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  // Relations
  @OneToMany(() => Watchlist, (watchlist) => watchlist.user)
  watchlists: Watchlist[];

  @OneToMany(() => Review, (review) => review.user)
  reviews: Review[];

  @OneToMany(() => Comment, (comment) => comment.user)
  comments: Comment[];

  @OneToMany(() => ClubMember, (clubMember) => clubMember.user)
  clubMemberships: ClubMember[];

  @OneToMany(() => PollVote, (pollVote) => pollVote.user)
  pollVotes: PollVote[];

  @OneToMany(() => Reminder, (reminder) => reminder.user)
  reminders: Reminder[];
}
"""

# Create Show Entity
show_entity = """import {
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
"""

# Create Season Entity
season_entity = """import {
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
"""

# Create Episode Entity  
episode_entity = """import {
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
"""

# Create Tag Entity
tag_entity = """import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
} from 'typeorm';
import { Show } from './show.entity';

@Entity('tags')
export class Tag {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, length: 100 })
  name: string;

  @Column({ length: 50, nullable: true })
  type: string;

  // Relations
  @ManyToMany(() => Show, (show) => show.tags)
  shows: Show[];
}
"""

# Write entity files
entities = {
    'src_users_entities_user.entity.ts': user_entity,
    'src_shows_entities_show.entity.ts': show_entity,
    'src_shows_entities_season.entity.ts': season_entity,
    'src_shows_entities_episode.entity.ts': episode_entity,
    'src_shows_entities_tag.entity.ts': tag_entity,
}

for filename, content in entities.items():
    with open(filename, 'w') as f:
        f.write(content)

print("✅ Created all entity files!")
print("Files created:", list(entities.keys()))