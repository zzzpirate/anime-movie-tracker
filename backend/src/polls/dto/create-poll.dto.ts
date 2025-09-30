import { IsNotEmpty, IsArray, IsOptional, IsObject, IsDateString } from 'class-validator';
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
