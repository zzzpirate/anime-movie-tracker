# Create seed data script and remaining services

# Clubs Service
clubs_service = """import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Club, ClubVisibility } from './entities/club.entity';
import { ClubMember, ClubRole } from './entities/club-member.entity';
import { Poll } from '../polls/entities/poll.entity';
import { CreateClubDto } from './dto/create-club.dto';
import { CreatePollDto } from '../polls/dto/create-poll.dto';
import { PollsService } from '../polls/polls.service';

@Injectable()
export class ClubsService {
  constructor(
    @InjectRepository(Club)
    private clubRepository: Repository<Club>,
    @InjectRepository(ClubMember)
    private clubMemberRepository: Repository<ClubMember>,
    @InjectRepository(Poll)
    private pollRepository: Repository<Poll>,
    private pollsService: PollsService,
  ) {}

  async findAll() {
    return this.clubRepository.find({
      where: { visibility: ClubVisibility.PUBLIC },
      relations: ['owner', 'members', 'members.user'],
    });
  }

  async findOne(id: number) {
    const club = await this.clubRepository.findOne({
      where: { id },
      relations: ['owner', 'members', 'members.user', 'polls'],
    });

    if (!club) {
      throw new NotFoundException(`Club with ID ${id} not found`);
    }

    return club;
  }

  async create(ownerId: number, createClubDto: CreateClubDto) {
    // Check if slug already exists
    const existingClub = await this.clubRepository.findOne({
      where: { slug: createClubDto.slug },
    });

    if (existingClub) {
      throw new ConflictException('Club with this slug already exists');
    }

    const club = this.clubRepository.create({
      ...createClubDto,
      ownerId,
    });

    const savedClub = await this.clubRepository.save(club);

    // Add owner as club member
    const ownerMember = this.clubMemberRepository.create({
      clubId: savedClub.id,
      userId: ownerId,
      role: ClubRole.OWNER,
    });

    await this.clubMemberRepository.save(ownerMember);

    return savedClub;
  }

  async joinClub(clubId: number, userId: number) {
    const club = await this.findOne(clubId);

    // Check if user is already a member
    const existingMember = await this.clubMemberRepository.findOne({
      where: { clubId, userId },
    });

    if (existingMember) {
      throw new ConflictException('User is already a member of this club');
    }

    const member = this.clubMemberRepository.create({
      clubId,
      userId,
      role: ClubRole.MEMBER,
    });

    await this.clubMemberRepository.save(member);

    return { message: 'Successfully joined the club' };
  }

  async leaveClub(clubId: number, userId: number) {
    const member = await this.clubMemberRepository.findOne({
      where: { clubId, userId },
    });

    if (!member) {
      throw new NotFoundException('User is not a member of this club');
    }

    if (member.role === ClubRole.OWNER) {
      throw new ConflictException('Club owner cannot leave the club');
    }

    await this.clubMemberRepository.remove(member);

    return { message: 'Successfully left the club' };
  }

  async getPolls(clubId: number) {
    return this.pollRepository.find({
      where: { clubId },
      relations: ['creator', 'show', 'episode'],
      order: { createdAt: 'DESC' },
    });
  }

  async createPoll(clubId: number, userId: number, createPollDto: CreatePollDto) {
    // Check if user is a member of the club
    const member = await this.clubMemberRepository.findOne({
      where: { clubId, userId },
    });

    if (!member) {
      throw new NotFoundException('User is not a member of this club');
    }

    const poll = this.pollRepository.create({
      clubId,
      createdBy: userId,
      ...createPollDto,
    });

    return this.pollRepository.save(poll);
  }
}
"""

# Seed data script
seed_script = """import { DataSource } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';

// Entities
import { User, UserRole } from '../users/entities/user.entity';
import { Show, ShowType, ShowStatus } from '../shows/entities/show.entity';
import { Season } from '../shows/entities/season.entity';
import { Episode } from '../shows/entities/episode.entity';
import { Tag } from '../shows/entities/tag.entity';
import { Club, ClubVisibility } from '../clubs/entities/club.entity';
import { ClubMember, ClubRole } from '../clubs/entities/club-member.entity';
import { Poll } from '../polls/entities/poll.entity';
import { PollVote } from '../polls/entities/poll-vote.entity';
import { Watchlist, WatchStatus } from '../watchlist/entities/watchlist.entity';
import { Review, ReviewVisibility } from '../reviews/entities/review.entity';
import { Comment } from '../comments/entities/comment.entity';

async function seed() {
  const configService = new ConfigService();
  
  const dataSource = new DataSource({
    type: 'postgres',
    host: configService.get('DATABASE_HOST'),
    port: +configService.get('DATABASE_PORT'),
    username: configService.get('DATABASE_USERNAME'),
    password: configService.get('DATABASE_PASSWORD'),
    database: configService.get('DATABASE_NAME'),
    entities: [__dirname + '/../**/*.entity{.ts,.js}'],
    synchronize: true,
  });

  await dataSource.initialize();

  console.log('🌱 Starting database seeding...');

  // Create tags
  const tagRepository = dataSource.getRepository(Tag);
  const tags = await tagRepository.save([
    { name: 'Action', type: 'genre' },
    { name: 'Drama', type: 'genre' },
    { name: 'Comedy', type: 'genre' },
    { name: 'Fantasy', type: 'genre' },
    { name: 'Sci-Fi', type: 'genre' },
    { name: 'Romance', type: 'genre' },
  ]);

  // Create users
  const userRepository = dataSource.getRepository(User);
  const hashedPassword1 = await bcrypt.hash('password123', 10);
  const hashedPassword2 = await bcrypt.hash('password123', 10);
  const hashedPassword3 = await bcrypt.hash('admin123', 10);

  const users = await userRepository.save([
    {
      username: 'otaku_master',
      email: 'otaku@example.com',
      hashedPassword: hashedPassword1,
      displayName: 'Otaku Master',
      role: UserRole.USER,
      bio: 'Anime binge-watcher and manga fan.',
      avatarUrl: 'https://i.pravatar.cc/150?img=1',
    },
    {
      username: 'series_buff',
      email: 'buff@example.com',
      hashedPassword: hashedPassword2,
      displayName: 'Series Buff',
      role: UserRole.USER,
      bio: 'TV series addict, sci-fi lover.',
      avatarUrl: 'https://i.pravatar.cc/150?img=2',
    },
    {
      username: 'admin_kai',
      email: 'admin@example.com',
      hashedPassword: hashedPassword3,
      displayName: 'Admin Kai',
      role: UserRole.ADMIN,
      bio: 'Managing the community.',
      avatarUrl: 'https://i.pravatar.cc/150?img=3',
    },
  ]);

  // Create shows
  const showRepository = dataSource.getRepository(Show);
  const shows = await showRepository.save([
    {
      title: 'Attack on Titan',
      type: ShowType.ANIME,
      synopsis: 'Humans fight titans beyond the walls in this post-apocalyptic world.',
      posterUrl: 'https://image.tmdb.org/t/p/w500/hTP1DtLGFamjfu8WqjnuQdP1n4i.jpg',
      backdropUrl: 'https://image.tmdb.org/t/p/w1280/33wUlCg8DZl7wYLbO9KX1N6qKBH.jpg',
      releaseYear: 2013,
      language: 'Japanese',
      status: ShowStatus.FINISHED,
      tags: [tags[0], tags[1], tags[3]], // Action, Drama, Fantasy
    },
    {
      title: 'Stranger Things',
      type: ShowType.TV,
      synopsis: 'A group of kids uncover supernatural mysteries in Hawkins.',
      posterUrl: 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg',
      backdropUrl: 'https://image.tmdb.org/t/p/w1280/56v2KjBlU4XaOv9rVYEQypROD7P.jpg',
      releaseYear: 2016,
      language: 'English',
      status: ShowStatus.FINISHED,
      tags: [tags[1], tags[3], tags[4]], // Drama, Fantasy, Sci-Fi
    },
    {
      title: 'Naruto',
      type: ShowType.ANIME,
      synopsis: "A ninja's journey to become Hokage.",
      posterUrl: 'https://image.tmdb.org/t/p/w500/aBkF3vr29qJ67G6tRdU6yRosqws.jpg',
      backdropUrl: 'https://image.tmdb.org/t/p/w1280/yXsWNiAKJ7tsZsLBJUdZ87yK2aG.jpg',
      releaseYear: 2002,
      language: 'Japanese',
      status: ShowStatus.FINISHED,
      tags: [tags[0], tags[2], tags[3]], // Action, Comedy, Fantasy
    },
  ]);

  // Create seasons and episodes
  const seasonRepository = dataSource.getRepository(Season);
  const episodeRepository = dataSource.getRepository(Episode);

  const season1 = await seasonRepository.save({
    showId: shows[0].id,
    seasonNumber: 1,
    title: 'Season 1',
  });

  await episodeRepository.save([
    {
      seasonId: season1.id,
      showId: shows[0].id,
      episodeNumber: 1,
      title: 'To You, in 2000 Years',
      airDate: new Date('2013-04-06'),
      runtime: 24,
      overview: 'The first episode of Attack on Titan.',
    },
    {
      seasonId: season1.id,
      showId: shows[0].id,
      episodeNumber: 2,
      title: 'That Day',
      airDate: new Date('2013-04-13'),
      runtime: 24,
      overview: 'The second episode.',
    },
  ]);

  // Create clubs
  const clubRepository = dataSource.getRepository(Club);
  const clubs = await clubRepository.save([
    {
      name: 'AoT Fans',
      slug: 'aot-fans',
      description: 'Discuss every Titan theory!',
      ownerId: users[0].id,
      visibility: ClubVisibility.PUBLIC,
    },
    {
      name: 'Stranger Squad',
      slug: 'stranger-squad',
      description: 'Everything Hawkins & the Upside Down.',
      ownerId: users[1].id,
      visibility: ClubVisibility.PUBLIC,
    },
  ]);

  // Create club members
  const clubMemberRepository = dataSource.getRepository(ClubMember);
  await clubMemberRepository.save([
    { clubId: clubs[0].id, userId: users[0].id, role: ClubRole.OWNER },
    { clubId: clubs[0].id, userId: users[1].id, role: ClubRole.MEMBER },
    { clubId: clubs[1].id, userId: users[1].id, role: ClubRole.OWNER },
    { clubId: clubs[1].id, userId: users[2].id, role: ClubRole.MEMBER },
  ]);

  // Create polls
  const pollRepository = dataSource.getRepository(Poll);
  const polls = await pollRepository.save([
    {
      clubId: clubs[0].id,
      question: 'Best Titan shifter?',
      options: [
        { id: 'a', text: 'Eren' },
        { id: 'b', text: 'Reiner' },
        { id: 'c', text: 'Annie' },
      ],
      createdBy: users[0].id,
      showId: shows[0].id,
    },
  ]);

  // Create poll votes
  const pollVoteRepository = dataSource.getRepository(PollVote);
  await pollVoteRepository.save([
    { pollId: polls[0].id, userId: users[0].id, optionIds: ['a'] },
    { pollId: polls[0].id, userId: users[1].id, optionIds: ['b'] },
  ]);

  // Create watchlist items
  const watchlistRepository = dataSource.getRepository(Watchlist);
  await watchlistRepository.save([
    {
      userId: users[0].id,
      showId: shows[0].id,
      status: WatchStatus.COMPLETED,
      score: 9,
      progress: { episodes_watched: 25 },
    },
    {
      userId: users[0].id,
      showId: shows[2].id,
      status: WatchStatus.WATCHING,
      progress: { episodes_watched: 150 },
    },
  ]);

  // Create reviews
  const reviewRepository = dataSource.getRepository(Review);
  const reviews = await reviewRepository.save([
    {
      userId: users[0].id,
      showId: shows[0].id,
      rating: 9,
      body: 'Absolutely mind-blowing anime with incredible plot twists!',
      spoiler: false,
      visibility: ReviewVisibility.PUBLIC,
    },
  ]);

  // Create comments
  const commentRepository = dataSource.getRepository(Comment);
  await commentRepository.save([
    {
      userId: users[1].id,
      reviewId: reviews[0].id,
      body: 'Totally agree, AoT is top-tier!',
      spoiler: false,
    },
  ]);

  console.log('✅ Database seeding completed successfully!');
  await dataSource.destroy();
}

seed().catch((error) => {
  console.error('❌ Error seeding database:', error);
  process.exit(1);
});
"""

# README file
readme_content = """# Anime Tracker Backend API

A comprehensive backend API for an anime and TV series tracking application built with NestJS, TypeORM, and PostgreSQL.

## Features

- **Authentication & Authorization**: JWT-based auth with role-based access control
- **User Management**: User profiles, watchlists, and preferences
- **Show Management**: Comprehensive show, season, and episode data
- **Community Features**: Clubs, polls, reviews, and comments
- **Real-time Features**: WebSocket support for live poll updates
- **Admin Panel**: Content moderation and user management
- **Search & Filtering**: Advanced search with faceted filtering
- **Streaming Integration**: Platform availability tracking

## Tech Stack

- **Framework**: NestJS (Node.js)
- **Database**: PostgreSQL with TypeORM
- **Authentication**: Passport JWT
- **Caching**: Redis
- **API Documentation**: Swagger/OpenAPI
- **Background Jobs**: Bull Queue
- **Email**: Nodemailer

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v13 or higher)
- Redis (v6 or higher)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd anime-tracker-backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your database and other configurations
```

4. Start the database with Docker:
```bash
docker-compose up -d postgres redis
```

5. Run database migrations:
```bash
npm run migration:run
```

6. Seed the database:
```bash
npm run seed
```

7. Start the development server:
```bash
npm run start:dev
```

The API will be available at `http://localhost:3000` and documentation at `http://localhost:3000/api/docs`.

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/refresh` - Refresh access token

### Shows
- `GET /api/v1/shows` - List shows with filtering
- `GET /api/v1/shows/:id` - Get show details
- `POST /api/v1/shows` - Create show (Admin)
- `GET /api/v1/shows/:id/seasons` - Get show seasons
- `GET /api/v1/seasons/:id/episodes` - Get season episodes

### Watchlist
- `GET /api/v1/watchlist` - Get user watchlist
- `POST /api/v1/watchlist` - Add show to watchlist
- `PATCH /api/v1/watchlist/:id` - Update watchlist item
- `DELETE /api/v1/watchlist/:id` - Remove from watchlist

### Clubs
- `GET /api/v1/clubs` - List public clubs
- `GET /api/v1/clubs/:id` - Get club details
- `POST /api/v1/clubs` - Create club
- `POST /api/v1/clubs/:id/join` - Join club
- `POST /api/v1/clubs/:id/leave` - Leave club
- `GET /api/v1/clubs/:id/polls` - Get club polls
- `POST /api/v1/clubs/:id/polls` - Create poll

### Polls
- `GET /api/v1/polls/:id` - Get poll details
- `POST /api/v1/polls/:id/vote` - Vote on poll
- `GET /api/v1/polls/:id/results` - Get poll results

## Database Schema

The application uses the following main entities:

- **Users**: User accounts with roles and profiles
- **Shows**: Anime/TV shows with metadata
- **Seasons/Episodes**: Hierarchical episode structure
- **Watchlist**: User's tracked shows with progress
- **Clubs**: Community groups for discussions
- **Polls**: Interactive voting within clubs
- **Reviews/Comments**: User-generated content
- **Tags**: Categorization and filtering

## Development

### Running Tests
```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

### Database Operations
```bash
# Generate migration
npm run migration:generate -- MigrationName

# Run migrations
npm run migration:run

# Revert migration
npm run migration:revert

# Seed database
npm run seed
```

### Code Quality
```bash
# Linting
npm run lint

# Formatting
npm run format
```

## Deployment

### Using Docker
```bash
# Build and run with docker-compose
docker-compose up --build
```

### Manual Deployment
1. Build the application:
```bash
npm run build
```

2. Set production environment variables
3. Run database migrations
4. Start the application:
```bash
npm run start:prod
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## License

This project is licensed under the MIT License.
"""

# Write service and other files
final_files = {
    'src_clubs_clubs.service.ts': clubs_service,
    'src_database_seeds_seed.ts': seed_script,
    'README_backend.md': readme_content,
}

for filename, content in final_files.items():
    with open(filename, 'w') as f:
        f.write(content)

print("✅ Created final backend files!")
print("Files created:", list(final_files.keys()))