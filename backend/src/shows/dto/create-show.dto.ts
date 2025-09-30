import { IsNotEmpty, IsOptional, IsEnum, IsNumber, IsArray, MaxLength } from 'class-validator';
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
