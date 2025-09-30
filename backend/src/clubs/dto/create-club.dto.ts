import { IsNotEmpty, IsOptional, IsEnum, MaxLength } from 'class-validator';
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
