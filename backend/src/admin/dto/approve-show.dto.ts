import { IsBoolean, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ApproveShowDto {
  @ApiProperty({ example: true, description: 'Whether to approve or reject the show' })
  @IsBoolean()
  approved: boolean;

  @ApiProperty({ 
    example: 'Show approved for public listing',
    required: false,
    description: 'Admin notes for approval/rejection'
  })
  @IsOptional()
  @IsString()
  notes?: string;
}
