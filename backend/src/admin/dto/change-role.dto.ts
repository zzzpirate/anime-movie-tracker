import { IsEnum, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { UserRole } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/users/entities/entity';

export class ChangeRoleDto {
  @ApiProperty({ 
    enum: UserRole, 
    example: UserRole.MODERATOR,
    description: 'New role for the user'
  })
  @IsEnum(UserRole)
  role: UserRole;

  @ApiProperty({ 
    example: 'Promoted for outstanding contributions',
    required: false,
    description: 'Reason for role change'
  })
  @IsOptional()
  @IsString()
  reason?: string;
}
