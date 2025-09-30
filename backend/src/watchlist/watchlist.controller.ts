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
