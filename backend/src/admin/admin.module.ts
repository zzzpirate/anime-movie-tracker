import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';
import { User } from '../users/entities/entity';
import { Show } from '../shows/entities/show.entity';
import { Review } from '../reviews/entities/review.entity';
import { Comment } from '../comments/entities/comment.entity';
import { Club } from '../clubs/entities/club.entity';
import { Poll } from '../polls/entities/poll.entity';
import { AdminAction } from './entities/admin-action.entity';
import { ModerationQueue } from './entities/moderation-queue.entity';
import { SystemLog } from './entities/system-log.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      // Core entities
      User,
      Show,
      Review,
      Comment,
      Club,
      Poll,
      // Admin-specific entities
      AdminAction,
      ModerationQueue,
      SystemLog,
    ])
  ],
  controllers: [AdminController],
  providers: [AdminService],
  exports: [AdminService],
})
export class AdminModule {}
