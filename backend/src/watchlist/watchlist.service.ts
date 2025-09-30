import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Watchlist } from './entities/watchlist.entity';
import { CreateWatchlistDto } from './dto/create-watchlist.dto';

@Injectable()
export class WatchlistService {
  constructor(
    @InjectRepository(Watchlist)
    private watchlistRepository: Repository<Watchlist>,
  ) {}

  async findUserWatchlist(userId: number) {
    const watchlist = await this.watchlistRepository.find({
      where: { userId },
      relations: ['show', 'show.tags'],
      order: { updatedAt: 'DESC' },
    });

    return watchlist;
  }

  async addToWatchlist(userId: number, createWatchlistDto: CreateWatchlistDto) {
    // Check if already exists
    const existing = await this.watchlistRepository.findOne({
      where: { userId, showId: createWatchlistDto.showId },
    });

    if (existing) {
      // Update existing
      Object.assign(existing, createWatchlistDto);
      return this.watchlistRepository.save(existing);
    }

    // Create new
    const watchlistItem = this.watchlistRepository.create({
      userId,
      ...createWatchlistDto,
    });

    return this.watchlistRepository.save(watchlistItem);
  }

  async update(
    id: number,
    userId: number,
    updateWatchlistDto: Partial<CreateWatchlistDto>,
  ) {
    const watchlistItem = await this.watchlistRepository.findOne({
      where: { id, userId },
    });

    if (!watchlistItem) {
      throw new NotFoundException('Watchlist item not found');
    }

    Object.assign(watchlistItem, updateWatchlistDto);
    return this.watchlistRepository.save(watchlistItem);
  }

  async remove(id: number, userId: number) {
    const watchlistItem = await this.watchlistRepository.findOne({
      where: { id, userId },
    });

    if (!watchlistItem) {
      throw new NotFoundException('Watchlist item not found');
    }

    await this.watchlistRepository.remove(watchlistItem);
    return { message: 'Watchlist item removed successfully' };
  }
}
