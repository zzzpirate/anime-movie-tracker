import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum ModerationAction {
  APPROVE = 'approve',
  REJECT = 'reject',
  FLAG = 'flag',
  DELETE = 'delete',
}

export class ModerateContentDto {
  @ApiProperty({ 
    enum: ModerationAction, 
    example: ModerationAction.APPROVE,
    description: 'Action to take on the content'
  })
  @IsEnum(ModerationAction)
  action: ModerationAction;

  @ApiProperty({ 
    example: 'Content violates community standards',
    required: false,
    description: 'Reason for moderation action'
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  reason?: string;
}
