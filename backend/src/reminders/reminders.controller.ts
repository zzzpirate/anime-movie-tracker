import {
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
import { RemindersService } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/reminders/reminders.service';
import { CreateReminderDto } from './dto/create-reminder.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Reminders')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('reminders')
export class RemindersController {
  constructor(private readonly remindersService: RemindersService) {}

  @ApiOperation({ summary: 'Get current user reminders' })
  @ApiResponse({ status: 200, description: 'User reminders list' })
  @Get()
  findMyReminders(@Request() req) {
    return this.remindersService.findUserReminders(req.user.id);
  }

  @ApiOperation({ summary: 'Get reminder by ID' })
  @Get(':id')
  findOne(@Param('id') id: string, @Request() req) {
    return this.remindersService.findOne(+id, req.user.id);
  }

  @ApiOperation({ summary: 'Create a reminder' })
  @ApiResponse({ status: 201, description: 'Reminder created successfully' })
  @Post()
  create(@Body() createReminderDto: CreateReminderDto, @Request() req) {
    return this.remindersService.create(req.user.id, createReminderDto);
  }

  @ApiOperation({ summary: 'Update reminder' })
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateReminderDto: Partial<CreateReminderDto>,
    @Request() req,
  ) {
    return this.remindersService.update(+id, req.user.id, updateReminderDto);
  }

  @ApiOperation({ summary: 'Delete reminder' })
  @Delete(':id')
  remove(@Param('id') id: string, @Request() req) {
    return this.remindersService.remove(+id, req.user.id);
  }

  @ApiOperation({ summary: 'Get upcoming reminders' })
  @Get('upcoming')
  getUpcoming(@Request() req) {
    return this.remindersService.getUpcomingReminders(req.user.id);
  }
}
