import { Injectable, NotFoundException } from '@nestjs/common';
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
