# Create additional core controllers and services

# Watchlist Controller
watchlist_controller = """import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { WatchlistService } from './watchlist.service';
import { CreateWatchlistDto } from './dto/create-watchlist.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Watchlist')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('watchlist')
export class WatchlistController {
  constructor(private readonly watchlistService: WatchlistService) {}

  @ApiOperation({ summary: 'Get current user watchlist' })
  @ApiResponse({ status: 200, description: 'User watchlist items' })
  @Get()
  findMyWatchlist(@Request() req) {
    return this.watchlistService.findUserWatchlist(req.user.id);
  }

  @ApiOperation({ summary: 'Get user watchlist by ID' })
  @Get('user/:userId')
  findUserWatchlist(@Param('userId') userId: string) {
    return this.watchlistService.findUserWatchlist(+userId);
  }

  @ApiOperation({ summary: 'Add show to watchlist' })
  @ApiResponse({ status: 201, description: 'Show added to watchlist' })
  @Post()
  addToWatchlist(@Body() createWatchlistDto: CreateWatchlistDto, @Request() req) {
    return this.watchlistService.addToWatchlist(req.user.id, createWatchlistDto);
  }

  @ApiOperation({ summary: 'Update watchlist item' })
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateWatchlistDto: Partial<CreateWatchlistDto>,
    @Request() req,
  ) {
    return this.watchlistService.update(+id, req.user.id, updateWatchlistDto);
  }

  @ApiOperation({ summary: 'Remove show from watchlist' })
  @Delete(':id')
  remove(@Param('id') id: string, @Request() req) {
    return this.watchlistService.remove(+id, req.user.id);
  }
}
"""

# Watchlist Service
watchlist_service = """import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Watchlist } from './entities/watchlist.entity';
import { CreateWatchlistDto } from './dto/create-watchlist.dto';

@Injectable()
export class WatchlistService {
  constructor(
    @InjectRepository(Watchlist)
    private watchlistRepository: Repository<Watchlist>,
  ) {}

  async findUserWatchlist(userId: number) {
    const watchlist = await this.watchlistRepository.find({
      where: { userId },
      relations: ['show', 'show.tags'],
      order: { updatedAt: 'DESC' },
    });

    return watchlist;
  }

  async addToWatchlist(userId: number, createWatchlistDto: CreateWatchlistDto) {
    // Check if already exists
    const existing = await this.watchlistRepository.findOne({
      where: { userId, showId: createWatchlistDto.showId },
    });

    if (existing) {
      // Update existing
      Object.assign(existing, createWatchlistDto);
      return this.watchlistRepository.save(existing);
    }

    // Create new
    const watchlistItem = this.watchlistRepository.create({
      userId,
      ...createWatchlistDto,
    });

    return this.watchlistRepository.save(watchlistItem);
  }

  async update(
    id: number,
    userId: number,
    updateWatchlistDto: Partial<CreateWatchlistDto>,
  ) {
    const watchlistItem = await this.watchlistRepository.findOne({
      where: { id, userId },
    });

    if (!watchlistItem) {
      throw new NotFoundException('Watchlist item not found');
    }

    Object.assign(watchlistItem, updateWatchlistDto);
    return this.watchlistRepository.save(watchlistItem);
  }

  async remove(id: number, userId: number) {
    const watchlistItem = await this.watchlistRepository.findOne({
      where: { id, userId },
    });

    if (!watchlistItem) {
      throw new NotFoundException('Watchlist item not found');
    }

    await this.watchlistRepository.remove(watchlistItem);
    return { message: 'Watchlist item removed successfully' };
  }
}
"""

# Polls Controller
polls_controller = """import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { PollsService } from './polls.service';
import { CreatePollDto } from './dto/create-poll.dto';
import { VotePollDto } from './dto/vote-poll.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Polls')
@Controller('polls')
export class PollsController {
  constructor(private readonly pollsService: PollsService) {}

  @ApiOperation({ summary: 'Get poll details and results' })
  @ApiResponse({ status: 200, description: 'Poll details with results' })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.pollsService.findOne(+id);
  }

  @ApiOperation({ summary: 'Vote on a poll' })
  @ApiResponse({ status: 200, description: 'Vote recorded successfully' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post(':id/vote')
  vote(@Param('id') id: string, @Body() votePollDto: VotePollDto, @Request() req) {
    return this.pollsService.vote(+id, req.user.id, votePollDto);
  }

  @ApiOperation({ summary: 'Get poll results' })
  @Get(':id/results')
  getResults(@Param('id') id: string) {
    return this.pollsService.getResults(+id);
  }
}
"""

# Polls Service
polls_service = """import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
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
"""

# Clubs Controller
clubs_controller = """import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ClubsService } from './clubs.service';
import { CreateClubDto } from './dto/create-club.dto';
import { CreatePollDto } from '../polls/dto/create-poll.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Clubs')
@Controller('clubs')
export class ClubsController {
  constructor(private readonly clubsService: ClubsService) {}

  @ApiOperation({ summary: 'Get all public clubs' })
  @ApiResponse({ status: 200, description: 'List of public clubs' })
  @Get()
  findAll() {
    return this.clubsService.findAll();
  }

  @ApiOperation({ summary: 'Get club details' })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.clubsService.findOne(+id);
  }

  @ApiOperation({ summary: 'Create a new club' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createClubDto: CreateClubDto, @Request() req) {
    return this.clubsService.create(req.user.id, createClubDto);
  }

  @ApiOperation({ summary: 'Join a club' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post(':id/join')
  join(@Param('id') id: string, @Request() req) {
    return this.clubsService.joinClub(+id, req.user.id);
  }

  @ApiOperation({ summary: 'Leave a club' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post(':id/leave')
  leave(@Param('id') id: string, @Request() req) {
    return this.clubsService.leaveClub(+id, req.user.id);
  }

  @ApiOperation({ summary: 'Get polls for a club' })
  @Get(':id/polls')
  getPolls(@Param('id') id: string) {
    return this.clubsService.getPolls(+id);
  }

  @ApiOperation({ summary: 'Create a poll in a club' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post(':id/polls')
  createPoll(
    @Param('id') id: string,
    @Body() createPollDto: CreatePollDto,
    @Request() req,
  ) {
    return this.clubsService.createPoll(+id, req.user.id, createPollDto);
  }
}
"""

# Write additional controller and service files
additional_files = {
    'src_watchlist_watchlist.controller.ts': watchlist_controller,
    'src_watchlist_watchlist.service.ts': watchlist_service,
    'src_polls_polls.controller.ts': polls_controller,
    'src_polls_polls.service.ts': polls_service,
    'src_clubs_clubs.controller.ts': clubs_controller,
}

for filename, content in additional_files.items():
    with open(filename, 'w') as f:
        f.write(content)

print("✅ Created additional controller and service files!")
print("Files created:", list(additional_files.keys()))