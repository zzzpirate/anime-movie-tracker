import { IsNotEmpty, IsOptional, IsEnum, IsNumber, IsBoolean, Min, Max } from 'class-validator';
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
