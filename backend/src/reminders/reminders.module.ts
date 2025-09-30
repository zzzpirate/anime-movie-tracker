import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RemindersService } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/reminders/reminders.service';
import { RemindersController } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/reminders/reminders.controller';
import { Reminder } from './entities/reminder.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Reminder])],
  controllers: [RemindersController],
  providers: [RemindersService],
  exports: [RemindersService],
})
export class RemindersModule {}
