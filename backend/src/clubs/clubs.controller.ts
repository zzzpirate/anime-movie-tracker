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
