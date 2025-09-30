import { IsArray, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class VotePollDto {
  @ApiProperty({ example: ['a'], description: 'Array of option IDs' })
  @IsArray()
  @IsString({ each: true })
  optionIds: string[];
}
