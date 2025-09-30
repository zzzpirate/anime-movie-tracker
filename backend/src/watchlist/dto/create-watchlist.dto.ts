import { IsNotEmpty, IsOptional, IsEnum, IsNumber, IsObject } from 'class-validator';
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
