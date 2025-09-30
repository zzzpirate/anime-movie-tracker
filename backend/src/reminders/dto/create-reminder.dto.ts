import { IsNotEmpty, IsNumber, IsDateString, IsOptional, IsEnum } from 'class-validator';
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
  remindAt: string;

  @ApiProperty({ example: 'America/New_York', required: false })
  @IsOptional()
  timezone?: string;

  @ApiProperty({ enum: ReminderMethod, example: ReminderMethod.PUSH, required: false })
  @IsOptional()
  @IsEnum(ReminderMethod)
  method?: ReminderMethod;
}
