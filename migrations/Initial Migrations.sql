-- 001_initial_migrations.sql
-- Initial PostgreSQL schema for Anime & TV Series Tracker
-- Generated migration: creates core tables, indexes, and constraints.

BEGIN;

-- Users
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  hashed_password VARCHAR(255) NOT NULL,
  display_name VARCHAR(100),
  avatar_url TEXT,
  role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('user','moderator','admin')),
  timezone VARCHAR(50) DEFAULT 'UTC',
  theme VARCHAR(10) DEFAULT 'auto' CHECK (theme IN ('auto','dark','light')),
  bio TEXT,
  settings JSONB DEFAULT '{}'::JSONB,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT now(),
  last_login TIMESTAMPTZ
);

-- Shows
CREATE TABLE shows (
  id SERIAL PRIMARY KEY,
  tmdb_id INT UNIQUE,
  title TEXT NOT NULL,
  alt_titles JSONB,
  type VARCHAR(20) NOT NULL CHECK (type IN ('anime','tv','movie')),
  poster_url TEXT,
  backdrop_url TEXT,
  synopsis TEXT,
  release_year INT,
  language VARCHAR(10),
  status VARCHAR(20) DEFAULT 'finished' CHECK (status IN ('ongoing','finished')),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Full-text search index on title + synopsis (English). Requires pg_trgm / tsvector.
CREATE INDEX IF NOT EXISTS idx_shows_search ON shows USING gin (to_tsvector('english', coalesce(title,'') || ' ' || coalesce(synopsis,'')));

-- Clubs and membership (for polls, discussions)
CREATE TABLE clubs (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  slug VARCHAR(150) UNIQUE NOT NULL,
  description TEXT,
  visibility VARCHAR(20) DEFAULT 'public' CHECK (visibility IN ('public','private','secret')),
  owner_id INT REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT now(),
  metadata JSONB DEFAULT '{}'::JSONB
);

CREATE TABLE club_members (
  id SERIAL PRIMARY KEY,
  club_id INT REFERENCES clubs(id) ON DELETE CASCADE,
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  role VARCHAR(20) DEFAULT 'member' CHECK (role IN ('member','moderator','owner')),
  joined_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (club_id, user_id)
);

-- Seasons & Episodes
CREATE TABLE seasons (
  id SERIAL PRIMARY KEY,
  show_id INT REFERENCES shows(id) ON DELETE CASCADE,
  season_number INT NOT NULL,
  title TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (show_id, season_number)
);

CREATE TABLE episodes (
  id SERIAL PRIMARY KEY,
  season_id INT REFERENCES seasons(id) ON DELETE CASCADE,
  show_id INT REFERENCES shows(id) ON DELETE CASCADE,
  episode_number INT NOT NULL,
  title TEXT,
  air_date TIMESTAMPTZ,
  runtime INT,
  overview TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (season_id, episode_number)
);

CREATE INDEX IF NOT EXISTS idx_episodes_show_air ON episodes (show_id, air_date);
CREATE INDEX IF NOT EXISTS idx_episodes_show_ep ON episodes (show_id, episode_number);

-- Watchlist (per-user)
CREATE TABLE user_watchlist (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  show_id INT REFERENCES shows(id) ON DELETE CASCADE,
  status VARCHAR(20) NOT NULL CHECK (status IN ('All','Watching','Completed','On Hold','Dropped','Plan to Watch')),
  score INT CHECK (score >= 1 AND score <= 10),
  progress JSONB DEFAULT '{"episodes_watched":0}'::JSONB,
  privacy VARCHAR(20) DEFAULT 'private' CHECK (privacy IN ('private','friends','public','club')),
  updated_at TIMESTAMPTZ DEFAULT now(),
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (user_id, show_id)
);

-- Polls & Votes
CREATE TABLE polls (
  id SERIAL PRIMARY KEY,
  club_id INT REFERENCES clubs(id) ON DELETE CASCADE,
  show_id INT REFERENCES shows(id),
  episode_id INT REFERENCES episodes(id),
  question TEXT NOT NULL,
  options JSONB NOT NULL,
  meta JSONB DEFAULT '{}'::JSONB,
  settings JSONB DEFAULT '{}'::JSONB,
  created_by INT REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT now(),
  expires_at TIMESTAMPTZ
);

CREATE TABLE poll_votes (
  id SERIAL PRIMARY KEY,
  poll_id INT REFERENCES polls(id) ON DELETE CASCADE,
  user_id INT REFERENCES users(id),
  option_ids TEXT[],
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (poll_id, user_id)
);

-- Reviews & Comments
CREATE TABLE reviews (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  show_id INT REFERENCES shows(id),
  episode_id INT REFERENCES episodes(id),
  rating INT CHECK (rating >= 1 AND rating <= 10),
  body TEXT,
  spoiler BOOLEAN DEFAULT FALSE,
  visibility VARCHAR(20) DEFAULT 'public' CHECK (visibility IN ('public','private','club-only')),
  created_at TIMESTAMPTZ DEFAULT now(),
  edited_at TIMESTAMPTZ
);

CREATE TABLE comments (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  parent_comment_id INT REFERENCES comments(id) ON DELETE SET NULL,
  review_id INT REFERENCES reviews(id) ON DELETE CASCADE,
  show_id INT REFERENCES shows(id),
  episode_id INT REFERENCES episodes(id),
  body TEXT,
  spoiler BOOLEAN DEFAULT FALSE,
  deleted BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT now(),
  edited_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_comments_review ON comments (review_id, created_at);

-- Tags and tag mapping
CREATE TABLE tags (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) UNIQUE NOT NULL,
  type VARCHAR(50)
);

CREATE TABLE show_tags (
  show_id INT REFERENCES shows(id) ON DELETE CASCADE,
  tag_id INT REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (show_id, tag_id)
);

-- Streaming providers & availability
CREATE TABLE streaming_providers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) UNIQUE,
  slug VARCHAR(100) UNIQUE,
  logo_url TEXT
);

CREATE TABLE show_streaming_availability (
  id SERIAL PRIMARY KEY,
  show_id INT REFERENCES shows(id) ON DELETE CASCADE,
  provider_id INT REFERENCES streaming_providers(id),
  link TEXT,
  country CHAR(2),
  type VARCHAR(20), -- subscription / rent / buy / free_ad
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (show_id, provider_id, country)
);

-- Reminders
CREATE TABLE reminders (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  episode_id INT REFERENCES episodes(id) ON DELETE CASCADE,
  remind_at TIMESTAMPTZ NOT NULL,
  timezone VARCHAR(50),
  method VARCHAR(20) CHECK (method IN ('push','email','calendar')),
  created_at TIMESTAMPTZ DEFAULT now(),
  sent_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_reminders_remind_at ON reminders (remind_at);

-- Watch events / analytics
CREATE TABLE watch_events (
  id BIGSERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  show_id INT,
  episode_id INT,
  event_type VARCHAR(50), -- play / pause / complete
  duration INT,
  metadata JSONB DEFAULT '{}'::JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_watch_events_user_created ON watch_events (user_id, created_at);

-- Social: follows
CREATE TABLE follows (
  follower_user_id INT REFERENCES users(id) ON DELETE CASCADE,
  followed_user_id INT REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (follower_user_id, followed_user_id)
);

-- Watchlist sharing
CREATE TABLE watchlist_shares (
  id SERIAL PRIMARY KEY,
  watchlist_id INT REFERENCES user_watchlist(id) ON DELETE CASCADE,
  token VARCHAR(255) UNIQUE,
  permission VARCHAR(20) DEFAULT 'view' CHECK (permission IN ('view','edit')),
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Reactions (likes, emojis) attached to multiple target types
CREATE TABLE reactions (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  target_type VARCHAR(50) NOT NULL,
  target_id INT NOT NULL,
  reaction_type VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (user_id, target_type, target_id, reaction_type)
);

-- Admin actions / audit log
CREATE TABLE admin_actions (
  id SERIAL PRIMARY KEY,
  admin_id INT REFERENCES users(id),
  action_type VARCHAR(100),
  target_type VARCHAR(100),
  target_id INT,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);

COMMIT;
