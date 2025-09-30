import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ShowsService } from './shows.service';
import { CreateShowDto } from './dto/create-show.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../users/entities/entity';

@ApiTags('Shows')
@Controller('shows')
export class ShowsController {
  constructor(private readonly showsService: ShowsService) {}

  @ApiOperation({ summary: 'Get all shows with filtering and pagination' })
  @ApiResponse({ status: 200, description: 'List of shows' })
  @Get()
  findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('q') search?: string,
    @Query('genre') genre?: string,
    @Query('language') language?: string,
    @Query('year') year?: string,
    @Query('type') type?: string,
  ) {
    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit) || 20;
    const yearNum = year ? parseInt(year) : undefined;

    return this.showsService.findAll({
      page: pageNum,
      limit: limitNum,
      search,
      genre,
      language,
      year: yearNum,
      type,
    });
  }

  @ApiOperation({ summary: 'Get show by ID' })
  @ApiResponse({ status: 200, description: 'Show details' })
  @ApiResponse({ status: 404, description: 'Show not found' })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.showsService.findOne(+id);
  }

  @ApiOperation({ summary: 'Create a new show (Admin only)' })
  @ApiResponse({ status: 201, description: 'Show created successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin access required' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Post()
  create(@Body() createShowDto: CreateShowDto) {
    return this.showsService.create(createShowDto);
  }

  @ApiOperation({ summary: 'Update show (Admin only)' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateShowDto: Partial<CreateShowDto>) {
    return this.showsService.update(+id, updateShowDto);
  }

  @ApiOperation({ summary: 'Delete show (Admin only)' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.showsService.remove(+id);
  }

  @ApiOperation({ summary: 'Get seasons for a show' })
  @Get(':id/seasons')
  getSeasons(@Param('id') id: string) {
    return this.showsService.getSeasons(+id);
  }

  @ApiOperation({ summary: 'Get episodes for a season' })
  @Get('seasons/:seasonId/episodes')
  getEpisodes(@Param('seasonId') seasonId: string) {
    return this.showsService.getEpisodes(+seasonId);
  }
}
