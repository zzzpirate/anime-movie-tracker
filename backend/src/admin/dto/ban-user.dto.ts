import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class BanUserDto {
  @ApiProperty({ example: true, description: 'Whether to ban or unban the user' })
  @IsBoolean()
  banned: boolean;

  @ApiProperty({ 
    example: 'Violation of community guidelines', 
    required: false,
    description: 'Reason for banning/unbanning'
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  reason?: string;
}
