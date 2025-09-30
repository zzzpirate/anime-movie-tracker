import {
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
