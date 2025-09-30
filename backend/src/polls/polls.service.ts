import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Poll } from './entities/poll.entity';
import { PollVote } from './entities/poll-vote.entity';
import { VotePollDto } from './dto/vote-poll.dto';

@Injectable()
export class PollsService {
  constructor(
    @InjectRepository(Poll)
    private pollRepository: Repository<Poll>,
    @InjectRepository(PollVote)
    private pollVoteRepository: Repository<PollVote>,
  ) {}

  async findOne(id: number) {
    const poll = await this.pollRepository.findOne({
      where: { id },
      relations: ['club', 'show', 'episode', 'creator', 'votes'],
    });

    if (!poll) {
      throw new NotFoundException(`Poll with ID ${id} not found`);
    }

    return poll;
  }

  async vote(pollId: number, userId: number, votePollDto: VotePollDto) {
    const poll = await this.findOne(pollId);

    // Check if poll is expired
    if (poll.expiresAt && new Date() > poll.expiresAt) {
      throw new ConflictException('Poll has expired');
    }

    // Check if user already voted
    const existingVote = await this.pollVoteRepository.findOne({
      where: { pollId, userId },
    });

    if (existingVote) {
      throw new ConflictException('User has already voted on this poll');
    }

    // Validate option IDs
    const pollOptions = poll.options as any[];
    const validOptionIds = pollOptions.map(option => option.id);
    const invalidOptions = votePollDto.optionIds.filter(
      optionId => !validOptionIds.includes(optionId)
    );

    if (invalidOptions.length > 0) {
      throw new ConflictException('Invalid option IDs provided');
    }

    // Check multi-select setting
    const settings = poll.settings as any;
    if (!settings?.multi_select && votePollDto.optionIds.length > 1) {
      throw new ConflictException('This poll does not allow multiple selections');
    }

    // Create vote
    const vote = this.pollVoteRepository.create({
      pollId,
      userId,
      optionIds: votePollDto.optionIds,
    });

    await this.pollVoteRepository.save(vote);

    return { message: 'Vote recorded successfully' };
  }

  async getResults(pollId: number) {
    const poll = await this.findOne(pollId);
    const votes = await this.pollVoteRepository.find({
      where: { pollId },
    });

    // Calculate vote counts
    const optionCounts = {};
    const pollOptions = poll.options as any[];

    // Initialize counts
    pollOptions.forEach(option => {
      optionCounts[option.id] = 0;
    });

    // Count votes
    votes.forEach(vote => {
      vote.optionIds.forEach(optionId => {
        optionCounts[optionId]++;
      });
    });

    // Format results
    const results = pollOptions.map(option => ({
      id: option.id,
      text: option.text,
      votes: optionCounts[option.id],
    }));

    return {
      pollId: poll.id,
      question: poll.question,
      options: results,
      totalVotes: votes.length,
      expiresAt: poll.expiresAt,
    };
  }
}
