import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, MoreThan, Between } from 'typeorm';
import { User, UserRole } from '../users/entities/entity';
import { Show } from '../shows/entities/show.entity';
import { Review } from '../reviews/entities/review.entity';
import { Comment } from '../comments/entities/comment.entity';
import { Club } from '../clubs/entities/club.entity';
import { Poll } from '../polls/entities/poll.entity';
import { AdminAction, AdminActionType } from './entities/admin-action.entity';
import { ModerationQueue, ModerationStatus } from './entities/moderation-queue.entity';
import { SystemLog, SystemLogLevel } from './entities/system-log.entity';
import { ModerationAction } from './dto/moderate-content.dto';
import { SystemLogFilterDto } from './dto/system-log-filter.dto';

@Injectable()
export class AdminService {
  private readonly logger = new Logger(AdminService.name);

  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Show)
    private showRepository: Repository<Show>,
    @InjectRepository(Review)
    private reviewRepository: Repository<Review>,
    @InjectRepository(Comment)
    private commentRepository: Repository<Comment>,
    @InjectRepository(Club)
    private clubRepository: Repository<Club>,
    @InjectRepository(Poll)
    private pollRepository: Repository<Poll>,
    @InjectRepository(AdminAction)
    private adminActionRepository: Repository<AdminAction>,
    @InjectRepository(ModerationQueue)
    private moderationQueueRepository: Repository<ModerationQueue>,
    @InjectRepository(SystemLog)
    private systemLogRepository: Repository<SystemLog>,
  ) {}

  async getDashboardStats() {
    const [
      totalUsers,
      totalShows,
      totalReviews,
      totalComments,
      totalClubs,
      totalPolls,
      activeUsers,
      pendingModeration,
    ] = await Promise.all([
      this.userRepository.count(),
      this.showRepository.count(),
      this.reviewRepository.count(),
      this.commentRepository.count(),
      this.clubRepository.count(),
      this.pollRepository.count(),
      this.userRepository.count({ where: { isActive: true } }),
      this.moderationQueueRepository.count({ where: { status: ModerationStatus.PENDING } }),
    ]);

    // Get recent activity (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const recentActivity = {
      newUsers: await this.userRepository.count({
        where: { createdAt: MoreThan(sevenDaysAgo) },
      }),
      newReviews: await this.reviewRepository.count({
        where: { createdAt: MoreThan(sevenDaysAgo) },
      }),
      newComments: await this.commentRepository.count({
        where: { createdAt: MoreThan(sevenDaysAgo) },
      }),
    };

    return {
      totals: {
        users: totalUsers,
        activeUsers,
        shows: totalShows,
        reviews: totalReviews,
        comments: totalComments,
        clubs: totalClubs,
        polls: totalPolls,
      },
      moderation: {
        pendingItems: pendingModeration,
      },
      recentActivity,
    };
  }

  async getAllUsers(page: number, limit: number, search?: string) {
    const skip = (page - 1) * limit;
    const queryBuilder = this.userRepository.createQueryBuilder('user')
      .select([
        'user.id',
        'user.username',
        'user.email',
        'user.displayName',
        'user.role',
        'user.isActive',
        'user.createdAt',
        'user.lastLogin',
      ]);

    if (search) {
      queryBuilder.andWhere(
        '(user.username ILIKE :search OR user.email ILIKE :search OR user.displayName ILIKE :search)',
        { search: `%${search}%` }
      );
    }

    queryBuilder
      .orderBy('user.createdAt', 'DESC')
      .skip(skip)
      .take(limit);

    const [users, total] = await queryBuilder.getManyAndCount();

    return {
      users,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getUserDetails(userId: number) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      relations: ['watchlists', 'reviews', 'comments', 'clubMemberships'],
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    return {
      ...user,
      stats: {
        reviewCount: user.reviews?.length || 0,
        commentCount: user.comments?.length || 0,
        watchlistCount: user.watchlists?.length || 0,
        clubCount: user.clubMemberships?.length || 0,
      },
    };
  }

  async toggleUserBan(userId: number, banned: boolean, reason?: string) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    user.isActive = !banned;
    await this.userRepository.save(user);

    // Log admin action
    await this.logAdminAction({
      adminUserId: 1, // This should come from request context
      targetUserId: userId,
      action: banned ? AdminActionType.USER_BAN : AdminActionType.USER_UNBAN,
      reason,
    });

    return {
      message: `User ${banned ? 'banned' : 'unbanned'} successfully`,
      user: { id: user.id, username: user.username, isActive: user.isActive }
    };
  }

  async changeUserRole(userId: number, newRole: UserRole, reason?: string) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    const oldRole = user.role;
    user.role = newRole;
    await this.userRepository.save(user);

    // Log admin action
    await this.logAdminAction({
      adminUserId: 1, // This should come from request context
      targetUserId: userId,
      action: AdminActionType.ROLE_CHANGE,
      reason,
      metadata: { oldRole, newRole },
    });

    return {
      message: 'User role updated successfully',
      user: { id: user.id, username: user.username, role: user.role }
    };
  }

  async getModerationQueue(type?: string, status?: string, page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;
    const queryBuilder = this.moderationQueueRepository.createQueryBuilder('queue')
      .leftJoinAndSelect('queue.contentAuthor', 'author')
      .leftJoinAndSelect('queue.reportedByUser', 'reporter')
      .leftJoinAndSelect('queue.moderator', 'moderator');

    if (type) {
      queryBuilder.andWhere('queue.contentType = :type', { type });
    }

    if (status) {
      queryBuilder.andWhere('queue.status = :status', { status });
    }

    queryBuilder
      .orderBy('queue.createdAt', 'DESC')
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

  async moderateContent(type: string, id: number, action: ModerationAction, reason?: string) {
    // This would need to be implemented based on the specific content type
    // For now, we'll create a placeholder implementation
    
    let repository: Repository<any>;
    let entity: any;

    switch (type) {
      case 'review':
        repository = this.reviewRepository;
        entity = await this.reviewRepository.findOne({ where: { id } });
        break;
      case 'comment':
        repository = this.commentRepository;
        entity = await this.commentRepository.findOne({ where: { id } });
        break;
      default:
        throw new NotFoundException(`Invalid content type: ${type}`);
    }

    if (!entity) {
      throw new NotFoundException(`${type} with ID ${id} not found`);
    }

    // Handle moderation action
    switch (action) {
      case ModerationAction.APPROVE:
        // Mark as approved
        break;
      case ModerationAction.REJECT:
      case ModerationAction.DELETE:
        if (type === 'comment') {
          entity.deleted = true;
          entity.body = '[Content removed by moderator]';
        } else if (type === 'review') {
          entity.body = '[Content removed by moderator]';
        }
        break;
    }

    await repository.save(entity);

    // Log admin action
    await this.logAdminAction({
      adminUserId: 1, // This should come from request context
      targetEntityType: type,
      targetEntityId: id,
      action: AdminActionType.CONTENT_MODERATE,
      reason,
      metadata: { moderationAction: action },
    });

    return {
      message: `${type} ${action}ed successfully`,
      [type]: entity,
    };
  }

  async getPendingShows() {
    // In a real implementation, you'd have a status field
    return this.showRepository.find({
      order: { createdAt: 'DESC' },
      take: 50,
    });
  }

  async approveShow(showId: number, approved: boolean, notes?: string) {
    const show = await this.showRepository.findOne({ where: { id: showId } });
    if (!show) {
      throw new NotFoundException(`Show with ID ${showId} not found`);
    }

    // Log admin action
    await this.logAdminAction({
      adminUserId: 1, // This should come from request context
      targetEntityType: 'show',
      targetEntityId: showId,
      action: approved ? AdminActionType.SHOW_APPROVE : AdminActionType.SHOW_REJECT,
      reason: notes,
    });

    return {
      message: `Show ${approved ? 'approved' : 'rejected'} successfully`,
      show: { id: show.id, title: show.title },
    };
  }

  async getAllClubs(page: number, limit: number) {
    const skip = (page - 1) * limit;

    const [clubs, total] = await this.clubRepository.findAndCount({
      relations: ['owner', 'members'],
      order: { createdAt: 'DESC' },
      skip,
      take: limit,
    });

    return {
      clubs,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async deleteClub(clubId: number) {
    const club = await this.clubRepository.findOne({ where: { id: clubId } });
    if (!club) {
      throw new NotFoundException(`Club with ID ${clubId} not found`);
    }

    await this.clubRepository.remove(club);

    // Log admin action
    await this.logAdminAction({
      adminUserId: 1, // This should come from request context
      targetEntityType: 'club',
      targetEntityId: clubId,
      action: AdminActionType.CLUB_DELETE,
      metadata: { clubName: club.name },
    });

    return {
      message: 'Club deleted successfully',
      club: { id: clubId, name: club.name },
    };
  }

  async getAdminActions(page: number, limit: number, adminUserId?: number) {
    const skip = (page - 1) * limit;
    const queryBuilder = this.adminActionRepository.createQueryBuilder('action')
      .leftJoinAndSelect('action.adminUser', 'admin')
      .leftJoinAndSelect('action.targetUser', 'target');

    if (adminUserId) {
      queryBuilder.andWhere('action.adminUserId = :adminUserId', { adminUserId });
    }

    queryBuilder
      .orderBy('action.createdAt', 'DESC')
      .skip(skip)
      .take(limit);

    const [actions, total] = await queryBuilder.getManyAndCount();

    return {
      actions,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getSystemLogs(page: number, limit: number, filters: SystemLogFilterDto) {
    const skip = (page - 1) * limit;
    const queryBuilder = this.systemLogRepository.createQueryBuilder('log');

    if (filters.level) {
      queryBuilder.andWhere('log.level = :level', { level: filters.level });
    }

    if (filters.module) {
      queryBuilder.andWhere('log.module = :module', { module: filters.module });
    }

    if (filters.startDate && filters.endDate) {
      queryBuilder.andWhere('log.createdAt BETWEEN :startDate AND :endDate', {
        startDate: filters.startDate,
        endDate: filters.endDate,
      });
    }

    queryBuilder
      .orderBy('log.createdAt', 'DESC')
      .skip(skip)
      .take(limit);

    const [logs, total] = await queryBuilder.getManyAndCount();

    return {
      logs,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getUserActivityReport(days: number) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const newUsers = await this.userRepository.count({
      where: { createdAt: MoreThan(startDate) },
    });

    const activeUsers = await this.userRepository.count({
      where: { lastLogin: MoreThan(startDate) },
    });

    return {
      period: `${days} days`,
      newUsers,
      activeUsers,
      startDate,
      endDate: new Date(),
    };
  }

  async getContentStatistics() {
    const [reviews, comments, shows, clubs] = await Promise.all([
      this.reviewRepository.count(),
      this.commentRepository.count(),
      this.showRepository.count(),
      this.clubRepository.count(),
    ]);

    return {
      reviews,
      comments,
      shows,
      clubs,
      totalContent: reviews + comments + shows + clubs,
    };
  }

  private async logAdminAction(actionData: {
    adminUserId: number;
    targetUserId?: number;
    targetEntityType?: string;
    targetEntityId?: number;
    action: AdminActionType;
    reason?: string;
    metadata?: Record<string, any>;
  }) {
    const adminAction = this.adminActionRepository.create(actionData);
    await this.adminActionRepository.save(adminAction);
  }
}
