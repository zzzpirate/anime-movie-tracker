import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduleModule } from '@nestjs/schedule';

import { DatabaseModule } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/database/database.module';
import { AuthModule } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/auth/auth.module';
import { UsersModule } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/users/users.module';
import { ShowsModule } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/shows/shows.module';
import { WatchlistModule } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/watchlist/watchlist.module';
import { ClubsModule } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/clubs/clubs.module';
import { PollsModule } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/polls/polls.module';
import { ReviewsModule } from './reviews/reviews.module';
import { CommentsModule } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/comments/comments.module';
import { RemindersModule } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/reminders/reminders.module';
import { AdminModule } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/admin/admin.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    ScheduleModule.forRoot(),
    DatabaseModule,
    AuthModule,
    UsersModule,
    ShowsModule,
    WatchlistModule,
    ClubsModule,
    PollsModule,
    ReviewsModule,
    CommentsModule,
    RemindersModule,
    AdminModule,
  ],
})
export class AppModule {}
