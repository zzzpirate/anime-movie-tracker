import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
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
