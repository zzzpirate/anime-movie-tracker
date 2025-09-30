# Create core controllers and services

# Auth Controller
auth_controller = """import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  UseGuards,
  Request,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiOperation({ summary: 'Register a new user' })
  @ApiResponse({ status: 201, description: 'User successfully registered' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @ApiOperation({ summary: 'Login user' })
  @ApiResponse({ status: 200, description: 'User successfully logged in' })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  @UseGuards(AuthGuard('local'))
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() loginDto: LoginDto, @Request() req) {
    return this.authService.login(req.user);
  }

  @ApiOperation({ summary: 'Refresh access token' })
  @ApiResponse({ status: 200, description: 'Token refreshed successfully' })
  @Post('refresh')
  async refresh(@Body() body: { refreshToken: string }) {
    return this.authService.refreshToken(body.refreshToken);
  }
}
"""

# Auth Service
auth_service = """import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from '../users/entities/user.entity';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.userRepository.findOne({ where: { email } });
    if (user && await bcrypt.compare(password, user.hashedPassword)) {
      const { hashedPassword, ...result } = user;
      return result;
    }
    return null;
  }

  async register(registerDto: RegisterDto) {
    const { email, username, password, ...rest } = registerDto;
    
    // Check if user already exists
    const existingUser = await this.userRepository.findOne({
      where: [{ email }, { username }],
    });
    
    if (existingUser) {
      throw new ConflictException('User with this email or username already exists');
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create user
    const user = this.userRepository.create({
      email,
      username,
      hashedPassword,
      ...rest,
    });

    const savedUser = await this.userRepository.save(user);
    
    // Generate tokens
    const tokens = await this.generateTokens(savedUser);
    
    const { hashedPassword: _, ...userWithoutPassword } = savedUser;
    
    return {
      user: userWithoutPassword,
      ...tokens,
    };
  }

  async login(user: any) {
    // Update last login
    await this.userRepository.update(user.id, { lastLogin: new Date() });
    
    const tokens = await this.generateTokens(user);
    
    return {
      user,
      ...tokens,
    };
  }

  async refreshToken(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken);
      const user = await this.userRepository.findOne({ where: { id: payload.sub } });
      
      if (!user) {
        throw new UnauthorizedException('User not found');
      }
      
      return this.generateTokens(user);
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  private async generateTokens(user: any) {
    const payload = { email: user.email, sub: user.id, role: user.role };
    
    return {
      accessToken: this.jwtService.sign(payload, { expiresIn: '15m' }),
      refreshToken: this.jwtService.sign(payload, { expiresIn: '7d' }),
    };
  }
}
"""

# Shows Controller
shows_controller = """import {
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
import { UserRole } from '../users/entities/user.entity';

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
"""

# Shows Service
shows_service = """import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, ILike } from 'typeorm';
import { Show } from './entities/show.entity';
import { Season } from './entities/season.entity';
import { Episode } from './entities/episode.entity';
import { Tag } from './entities/tag.entity';
import { CreateShowDto } from './dto/create-show.dto';

interface FindAllOptions {
  page: number;
  limit: number;
  search?: string;
  genre?: string;
  language?: string;
  year?: number;
  type?: string;
}

@Injectable()
export class ShowsService {
  constructor(
    @InjectRepository(Show)
    private showRepository: Repository<Show>,
    @InjectRepository(Season)
    private seasonRepository: Repository<Season>,
    @InjectRepository(Episode)
    private episodeRepository: Repository<Episode>,
    @InjectRepository(Tag)
    private tagRepository: Repository<Tag>,
  ) {}

  async findAll(options: FindAllOptions) {
    const { page, limit, search, genre, language, year, type } = options;
    const skip = (page - 1) * limit;

    const queryBuilder = this.showRepository.createQueryBuilder('show')
      .leftJoinAndSelect('show.tags', 'tags')
      .leftJoinAndSelect('show.seasons', 'seasons');

    if (search) {
      queryBuilder.andWhere(
        '(show.title ILIKE :search OR show.synopsis ILIKE :search)',
        { search: `%${search}%` }
      );
    }

    if (genre) {
      queryBuilder.andWhere('tags.name ILIKE :genre', { genre: `%${genre}%` });
    }

    if (language) {
      queryBuilder.andWhere('show.language = :language', { language });
    }

    if (year) {
      queryBuilder.andWhere('show.releaseYear = :year', { year });
    }

    if (type) {
      queryBuilder.andWhere('show.type = :type', { type });
    }

    queryBuilder
      .orderBy('show.createdAt', 'DESC')
      .skip(skip)
      .take(limit);

    const [items, total] = await queryBuilder.getManyAndCount();

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: number) {
    const show = await this.showRepository.findOne({
      where: { id },
      relations: ['tags', 'seasons', 'seasons.episodes', 'reviews', 'reviews.user'],
    });

    if (!show) {
      throw new NotFoundException(`Show with ID ${id} not found`);
    }

    return show;
  }

  async create(createShowDto: CreateShowDto) {
    const { tagIds, ...showData } = createShowDto;
    
    const show = this.showRepository.create(showData);
    
    if (tagIds && tagIds.length > 0) {
      const tags = await this.tagRepository.findByIds(tagIds);
      show.tags = tags;
    }

    return this.showRepository.save(show);
  }

  async update(id: number, updateShowDto: Partial<CreateShowDto>) {
    const show = await this.findOne(id);
    
    const { tagIds, ...showData } = updateShowDto;
    
    Object.assign(show, showData);
    
    if (tagIds) {
      const tags = await this.tagRepository.findByIds(tagIds);
      show.tags = tags;
    }

    return this.showRepository.save(show);
  }

  async remove(id: number) {
    const show = await this.findOne(id);
    await this.showRepository.remove(show);
    return { message: `Show with ID ${id} has been deleted` };
  }

  async getSeasons(showId: number) {
    const seasons = await this.seasonRepository.find({
      where: { showId },
      relations: ['episodes'],
      order: { seasonNumber: 'ASC' },
    });

    return seasons;
  }

  async getEpisodes(seasonId: number) {
    const episodes = await this.episodeRepository.find({
      where: { seasonId },
      order: { episodeNumber: 'ASC' },
    });

    return episodes;
  }
}
"""

# Write controller and service files
controller_service_files = {
    'src_auth_auth.controller.ts': auth_controller,
    'src_auth_auth.service.ts': auth_service,
    'src_shows_shows.controller.ts': shows_controller,
    'src_shows_shows.service.ts': shows_service,
}

for filename, content in controller_service_files.items():
    with open(filename, 'w') as f:
        f.write(content)

print("✅ Created core controller and service files!")
print("Files created:", list(controller_service_files.keys()))