import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClubsService } from './clubs.service';
import { ClubsController } from './clubs.controller';
import { Club } from './entities/club.entity';
import { ClubMember } from './entities/club-member.entity';
import { Poll } from '../polls/entities/poll.entity';
import { PollsService } from '../polls/polls.service';
import { PollVote } from '../polls/entities/poll-vote.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Club, ClubMember, Poll, PollVote])],
  controllers: [ClubsController],
  providers: [ClubsService, PollsService],
  exports: [ClubsService],
})
export class ClubsModule {}
