# Create DTOs for the application

# Auth DTOs
login_dto = """import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'password123' })
  @IsNotEmpty()
  @MinLength(6)
  password: string;
}
"""

register_dto = """import { IsEmail, IsNotEmpty, MinLength, IsOptional, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ example: 'john_doe' })
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(50)
  username: string;

  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'password123' })
  @IsNotEmpty()
  @MinLength(6)
  password: string;

  @ApiProperty({ example: 'John Doe', required: false })
  @IsOptional()
  @MaxLength(100)
  displayName?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  bio?: string;
}
"""

# User DTOs
create_user_dto = """import { IsEmail, IsNotEmpty, IsOptional, IsEnum, MaxLength, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { UserRole } from '../entities/user.entity';

export class CreateUserDto {
  @ApiProperty({ example: 'john_doe' })
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(50)
  username: string;

  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'password123' })
  @IsNotEmpty()
  @MinLength(6)
  password: string;

  @ApiProperty({ example: 'John Doe', required: false })
  @IsOptional()
  @MaxLength(100)
  displayName?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  avatarUrl?: string;

  @ApiProperty({ enum: UserRole, default: UserRole.USER, required: false })
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;

  @ApiProperty({ required: false })
  @IsOptional()
  bio?: string;
}
"""

# Show DTOs
create_show_dto = """import { IsNotEmpty, IsOptional, IsEnum, IsNumber, IsArray, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ShowType, ShowStatus } from '../entities/show.entity';

export class CreateShowDto {
  @ApiProperty({ example: 'Attack on Titan' })
  @IsNotEmpty()
  @MaxLength(255)
  title: string;

  @ApiProperty({ enum: ShowType, example: ShowType.ANIME })
  @IsEnum(ShowType)
  type: ShowType;

  @ApiProperty({ required: false })
  @IsOptional()
  synopsis?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  posterUrl?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  backdropUrl?: string;

  @ApiProperty({ example: 2013, required: false })
  @IsOptional()
  @IsNumber()
  releaseYear?: number;

  @ApiProperty({ example: 'Japanese', required: false })
  @IsOptional()
  language?: string;

  @ApiProperty({ enum: ShowStatus, default: ShowStatus.FINISHED, required: false })
  @IsOptional()
  @IsEnum(ShowStatus)
  status?: ShowStatus;

  @ApiProperty({ example: [1, 2, 3], required: false })
  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  tagIds?: number[];

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  tmdbId?: number;
}
"""

# Watchlist DTOs
create_watchlist_dto = """import { IsNotEmpty, IsOptional, IsEnum, IsNumber, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { WatchStatus, WatchlistPrivacy } from '../entities/watchlist.entity';

export class CreateWatchlistDto {
  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsNumber()
  showId: number;

  @ApiProperty({ enum: WatchStatus, example: WatchStatus.WATCHING })
  @IsEnum(WatchStatus)
  status: WatchStatus;

  @ApiProperty({ example: 5, required: false, minimum: 1, maximum: 10 })
  @IsOptional()
  @IsNumber()
  score?: number;

  @ApiProperty({ 
    example: { episodes_watched: 12, last_watched_episode_id: 345 }, 
    required: false 
  })
  @IsOptional()
  @IsObject()
  progress?: Record<string, any>;

  @ApiProperty({ 
    enum: WatchlistPrivacy, 
    default: WatchlistPrivacy.PRIVATE, 
    required: false 
  })
  @IsOptional()
  @IsEnum(WatchlistPrivacy)
  privacy?: WatchlistPrivacy;
}
"""

# Club DTOs
create_club_dto = """import { IsNotEmpty, IsOptional, IsEnum, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ClubVisibility } from '../entities/club.entity';

export class CreateClubDto {
  @ApiProperty({ example: 'Attack on Titan Fans' })
  @IsNotEmpty()
  @MaxLength(150)
  name: string;

  @ApiProperty({ example: 'aot-fans' })
  @IsNotEmpty()
  @MaxLength(150)
  slug: string;

  @ApiProperty({ required: false })
  @IsOptional()
  description?: string;

  @ApiProperty({ 
    enum: ClubVisibility, 
    default: ClubVisibility.PUBLIC, 
    required: false 
  })
  @IsOptional()
  @IsEnum(ClubVisibility)
  visibility?: ClubVisibility;
}
"""

# Poll DTOs
create_poll_dto = """import { IsNotEmpty, IsArray, IsOptional, IsObject, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePollDto {
  @ApiProperty({ example: 'Who is the best character?' })
  @IsNotEmpty()
  question: string;

  @ApiProperty({ 
    example: [
      { id: 'a', text: 'Eren Yeager' },
      { id: 'b', text: 'Mikasa Ackerman' },
      { id: 'c', text: 'Levi Ackerman' }
    ]
  })
  @IsArray()
  options: Array<{ id: string; text: string }>;

  @ApiProperty({ 
    example: { anonymous: true, multi_select: false }, 
    required: false 
  })
  @IsOptional()
  @IsObject()
  settings?: Record<string, any>;

  @ApiProperty({ example: '2025-12-31T23:59:59Z', required: false })
  @IsOptional()
  @IsDateString()
  expiresAt?: Date;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  showId?: number;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  episodeId?: number;
}
"""

vote_poll_dto = """import { IsArray, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class VotePollDto {
  @ApiProperty({ example: ['a'], description: 'Array of option IDs' })
  @IsArray()
  @IsString({ each: true })
  optionIds: string[];
}
"""

# Review DTOs
create_review_dto = """import { IsNotEmpty, IsOptional, IsEnum, IsNumber, IsBoolean, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ReviewVisibility } from '../entities/review.entity';

export class CreateReviewDto {
  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsNumber()
  showId: number;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsNumber()
  episodeId?: number;

  @ApiProperty({ example: 9, minimum: 1, maximum: 10, required: false })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(10)
  rating?: number;

  @ApiProperty({ example: 'Amazing anime with great character development!' })
  @IsNotEmpty()
  body: string;

  @ApiProperty({ example: false, required: false })
  @IsOptional()
  @IsBoolean()
  spoiler?: boolean;

  @ApiProperty({ 
    enum: ReviewVisibility, 
    default: ReviewVisibility.PUBLIC, 
    required: false 
  })
  @IsOptional()
  @IsEnum(ReviewVisibility)
  visibility?: ReviewVisibility;
}
"""

# Comment DTOs
create_comment_dto = """import { IsNotEmpty, IsOptional, IsNumber, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCommentDto {
  @ApiProperty({ example: 'Great review! I totally agree.' })
  @IsNotEmpty()
  body: string;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsNumber()
  parentCommentId?: number;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsNumber()
  reviewId?: number;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsNumber()
  showId?: number;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsNumber()
  episodeId?: number;

  @ApiProperty({ example: false, required: false })
  @IsOptional()
  @IsBoolean()
  spoiler?: boolean;
}
"""

# Reminder DTOs
create_reminder_dto = """import { IsNotEmpty, IsNumber, IsDateString, IsOptional, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ReminderMethod } from '../entities/reminder.entity';

export class CreateReminderDto {
  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @IsNumber()
  episodeId: number;

  @ApiProperty({ example: '2025-10-01T19:00:00Z' })
  @IsNotEmpty()
  @IsDateString()
  remindAt: Date;

  @ApiProperty({ example: 'America/New_York', required: false })
  @IsOptional()
  timezone?: string;

  @ApiProperty({ enum: ReminderMethod, example: ReminderMethod.PUSH, required: false })
  @IsOptional()
  @IsEnum(ReminderMethod)
  method?: ReminderMethod;
}
"""

# Write all DTO files
dto_files = {
    'src_auth_dto_login.dto.ts': login_dto,
    'src_auth_dto_register.dto.ts': register_dto,
    'src_users_dto_create-user.dto.ts': create_user_dto,
    'src_shows_dto_create-show.dto.ts': create_show_dto,
    'src_watchlist_dto_create-watchlist.dto.ts': create_watchlist_dto,
    'src_clubs_dto_create-club.dto.ts': create_club_dto,
    'src_polls_dto_create-poll.dto.ts': create_poll_dto,
    'src_polls_dto_vote-poll.dto.ts': vote_poll_dto,
    'src_reviews_dto_create-review.dto.ts': create_review_dto,
    'src_comments_dto_create-comment.dto.ts': create_comment_dto,
    'src_reminders_dto_create-reminder.dto.ts': create_reminder_dto,
}

for filename, content in dto_files.items():
    with open(filename, 'w') as f:
        f.write(content)

print("✅ Created all DTO files!")
print("Files created:", list(dto_files.keys()))