import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/users/users.service';
import { UsersController } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/users/users.controller';
import { User } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/users/entities/entity';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
