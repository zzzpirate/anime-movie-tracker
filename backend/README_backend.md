# Anime Tracker Backend API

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
