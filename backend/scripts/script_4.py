# Create remaining entities

# Watchlist Entity
watchlist_entity = """import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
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
"""

# Club Entity
club_entity = """import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { ClubMember } from './club-member.entity';
import { Poll } from '../../polls/entities/poll.entity';

export enum ClubVisibility {
  PUBLIC = 'public',
  PRIVATE = 'private',
  SECRET = 'secret',
}

@Entity('clubs')
export class Club {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  name: string;

  @Column({ unique: true, length: 150 })
  slug: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: ClubVisibility,
    default: ClubVisibility.PUBLIC,
  })
  visibility: ClubVisibility;

  @Column({ name: 'owner_id' })
  ownerId: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ type: 'jsonb', default: {} })
  metadata: Record<string, any>;

  // Relations
  @ManyToOne(() => User)
  @JoinColumn({ name: 'owner_id' })
  owner: User;

  @OneToMany(() => ClubMember, (member) => member.club, { cascade: true })
  members: ClubMember[];

  @OneToMany(() => Poll, (poll) => poll.club)
  polls: Poll[];
}
"""

# Club Member Entity
club_member_entity = """import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';
import { Club } from './club.entity';
import { User } from '../../users/entities/user.entity';

export enum ClubRole {
  MEMBER = 'member',
  MODERATOR = 'moderator',
  OWNER = 'owner',
}

@Entity('club_members')
@Unique(['clubId', 'userId'])
export class ClubMember {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'club_id' })
  clubId: number;

  @Column({ name: 'user_id' })
  userId: number;

  @Column({
    type: 'enum',
    enum: ClubRole,
    default: ClubRole.MEMBER,
  })
  role: ClubRole;

  @CreateDateColumn({ name: 'joined_at' })
  joinedAt: Date;

  // Relations
  @ManyToOne(() => Club, (club) => club.members, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'club_id' })
  club: Club;

  @ManyToOne(() => User, (user) => user.clubMemberships, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;
}
"""

# Poll Entity
poll_entity = """import {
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
import { User } from '../../users/entities/user.entity';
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
"""

# Poll Vote Entity
poll_vote_entity = """import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';
import { Poll } from './poll.entity';
import { User } from '../../users/entities/user.entity';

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
"""

# Review Entity
review_entity = """import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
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
"""

# Comment Entity
comment_entity = """import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Review } from '../../reviews/entities/review.entity';
import { Show } from '../../shows/entities/show.entity';
import { Episode } from '../../shows/entities/episode.entity';

@Entity('comments')
export class Comment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id' })
  userId: number;

  @Column({ name: 'parent_comment_id', nullable: true })
  parentCommentId: number;

  @Column({ name: 'review_id', nullable: true })
  reviewId: number;

  @Column({ name: 'show_id', nullable: true })
  showId: number;

  @Column({ name: 'episode_id', nullable: true })
  episodeId: number;

  @Column({ type: 'text', nullable: true })
  body: string;

  @Column({ default: false })
  spoiler: boolean;

  @Column({ default: false })
  deleted: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'edited_at' })
  editedAt: Date;

  // Relations
  @ManyToOne(() => User, (user) => user.comments)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Comment, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'parent_comment_id' })
  parentComment: Comment;

  @OneToMany(() => Comment, (comment) => comment.parentComment)
  replies: Comment[];

  @ManyToOne(() => Review, (review) => review.comments, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'review_id' })
  review: Review;

  @ManyToOne(() => Show)
  @JoinColumn({ name: 'show_id' })
  show: Show;

  @ManyToOne(() => Episode)
  @JoinColumn({ name: 'episode_id' })
  episode: Episode;
}
"""

# Reminder Entity
reminder_entity = """import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Episode } from '../../shows/entities/episode.entity';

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
"""

# Write all remaining entity files
remaining_entities = {
    'src_watchlist_entities_watchlist.entity.ts': watchlist_entity,
    'src_clubs_entities_club.entity.ts': club_entity,
    'src_clubs_entities_club-member.entity.ts': club_member_entity,
    'src_polls_entities_poll.entity.ts': poll_entity,
    'src_polls_entities_poll-vote.entity.ts': poll_vote_entity,
    'src_reviews_entities_review.entity.ts': review_entity,
    'src_comments_entities_comment.entity.ts': comment_entity,
    'src_reminders_entities_reminder.entity.ts': reminder_entity,
}

for filename, content in remaining_entities.items():
    with open(filename, 'w') as f:
        f.write(content)

print("✅ Created all remaining entity files!")
print("Files created:", list(remaining_entities.keys()))