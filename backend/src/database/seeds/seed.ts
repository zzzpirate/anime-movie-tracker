import { DataSource } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';

// Entities
import { User, UserRole } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/users/entities/entity';
import { Show, ShowType, ShowStatus } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/shows/entities/show.entity';
import { Season } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/shows/entities/season.entity';
import { Episode } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/shows/entities/episode.entity';
import { Tag } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/shows/entities/tag.entity';
import { Club, ClubVisibility } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/clubs/entities/club.entity';
import { ClubMember, ClubRole } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/clubs/entities/club-member.entity';
import { Poll } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/polls/entities/poll.entity';
import { PollVote } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/polls/entities/poll-vote.entity';
import { Watchlist, WatchStatus } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/watchlist/entities/watchlist.entity';
import { Review, ReviewVisibility } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/reviews/entities/review.entity';
import { Comment } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/comments/entities/comment.entity';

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
