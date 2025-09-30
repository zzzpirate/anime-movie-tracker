/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/admin/admin.controller.ts":
/*!***************************************!*\
  !*** ./src/admin/admin.controller.ts ***!
  \***************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e, _f;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AdminController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const admin_service_1 = __webpack_require__(/*! ./src/admin/admin.service */ "./src/admin/admin.service.ts");
const jwt_auth_guard_1 = __webpack_require__(/*! ../auth/guards/jwt-auth.guard */ "./src/auth/guards/jwt-auth.guard.ts");
const roles_guard_1 = __webpack_require__(/*! ../auth/guards/roles.guard */ "./src/auth/guards/roles.guard.ts");
const roles_decorator_1 = __webpack_require__(/*! ../common/decorators/roles.decorator */ "./src/common/decorators/roles.decorator.ts");
const entity_1 = __webpack_require__(/*! ../users/entities/entity */ "./src/users/entities/entity.ts");
const ban_user_dto_1 = __webpack_require__(/*! ./dto/ban-user.dto */ "./src/admin/dto/ban-user.dto.ts");
const change_role_dto_1 = __webpack_require__(/*! ./dto/change-role.dto */ "./src/admin/dto/change-role.dto.ts");
const moderate_content_dto_1 = __webpack_require__(/*! ./dto/moderate-content.dto */ "./src/admin/dto/moderate-content.dto.ts");
const approve_show_dto_1 = __webpack_require__(/*! ./dto/approve-show.dto */ "./src/admin/dto/approve-show.dto.ts");
const system_log_filter_dto_1 = __webpack_require__(/*! ./dto/system-log-filter.dto */ "./src/admin/dto/system-log-filter.dto.ts");
let AdminController = class AdminController {
    constructor(adminService) {
        this.adminService = adminService;
    }
    getDashboardStats() {
        return this.adminService.getDashboardStats();
    }
    getAllUsers(page = '1', limit = '20', search) {
        return this.adminService.getAllUsers(+page, +limit, search);
    }
    banUser(id, banUserDto) {
        return this.adminService.toggleUserBan(id, banUserDto.banned, banUserDto.reason);
    }
    changeUserRole(id, changeRoleDto) {
        return this.adminService.changeUserRole(id, changeRoleDto.role, changeRoleDto.reason);
    }
    getUserDetails(id) {
        return this.adminService.getUserDetails(id);
    }
    getModerationQueue(type, status, page = '1', limit = '20') {
        return this.adminService.getModerationQueue(type, status, +page, +limit);
    }
    moderateContent(type, id, moderateContentDto) {
        return this.adminService.moderateContent(type, id, moderateContentDto.action, moderateContentDto.reason);
    }
    getPendingShows() {
        return this.adminService.getPendingShows();
    }
    approveShow(id, approveShowDto) {
        return this.adminService.approveShow(id, approveShowDto.approved, approveShowDto.notes);
    }
    getAllClubs(page = '1', limit = '20') {
        return this.adminService.getAllClubs(+page, +limit);
    }
    deleteClub(id) {
        return this.adminService.deleteClub(id);
    }
    getAdminActions(page = '1', limit = '50', adminId) {
        const adminUserId = adminId ? +adminId : undefined;
        return this.adminService.getAdminActions(+page, +limit, adminUserId);
    }
    getSystemLogs(page = '1', limit = '50', filters) {
        return this.adminService.getSystemLogs(+page, +limit, filters);
    }
    getUserActivityReport(days = '30') {
        return this.adminService.getUserActivityReport(+days);
    }
    getContentStatistics() {
        return this.adminService.getContentStatistics();
    }
};
exports.AdminController = AdminController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get admin dashboard statistics' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Dashboard statistics' }),
    (0, common_1.Get)('dashboard'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getDashboardStats", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get all users with pagination and search' }),
    (0, swagger_1.ApiQuery)({ name: 'page', required: false, type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'limit', required: false, type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'search', required: false, type: String }),
    (0, common_1.Get)('users'),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('search')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getAllUsers", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Ban or unban a user' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'User ban status updated' }),
    (0, common_1.Patch)('users/:id/ban'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, typeof (_b = typeof ban_user_dto_1.BanUserDto !== "undefined" && ban_user_dto_1.BanUserDto) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "banUser", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Change user role' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'User role updated' }),
    (0, common_1.Patch)('users/:id/role'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, typeof (_c = typeof change_role_dto_1.ChangeRoleDto !== "undefined" && change_role_dto_1.ChangeRoleDto) === "function" ? _c : Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "changeUserRole", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get user details for admin' }),
    (0, common_1.Get)('users/:id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getUserDetails", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get moderation queue' }),
    (0, swagger_1.ApiQuery)({ name: 'type', required: false, enum: ['review', 'comment', 'show', 'club'] }),
    (0, swagger_1.ApiQuery)({ name: 'status', required: false, enum: ['pending', 'approved', 'rejected'] }),
    (0, common_1.Get)('moderation/queue'),
    __param(0, (0, common_1.Query)('type')),
    __param(1, (0, common_1.Query)('status')),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getModerationQueue", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Moderate content' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Content moderated successfully' }),
    (0, common_1.Patch)('moderation/:type/:id'),
    __param(0, (0, common_1.Param)('type')),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number, typeof (_d = typeof moderate_content_dto_1.ModerateContentDto !== "undefined" && moderate_content_dto_1.ModerateContentDto) === "function" ? _d : Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "moderateContent", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get shows pending approval' }),
    (0, common_1.Get)('shows/pending'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getPendingShows", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Approve or reject a show' }),
    (0, common_1.Patch)('shows/:id/approve'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, typeof (_e = typeof approve_show_dto_1.ApproveShowDto !== "undefined" && approve_show_dto_1.ApproveShowDto) === "function" ? _e : Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "approveShow", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get all clubs for admin oversight' }),
    (0, common_1.Get)('clubs'),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getAllClubs", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Delete a club' }),
    (0, common_1.Delete)('clubs/:id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "deleteClub", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get admin actions history' }),
    (0, common_1.Get)('actions'),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('adminId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getAdminActions", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get system logs' }),
    (0, common_1.Get)('logs'),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, typeof (_f = typeof system_log_filter_dto_1.SystemLogFilterDto !== "undefined" && system_log_filter_dto_1.SystemLogFilterDto) === "function" ? _f : Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getSystemLogs", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get user activity report' }),
    (0, common_1.Get)('reports/user-activity'),
    __param(0, (0, common_1.Query)('days')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getUserActivityReport", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get content statistics' }),
    (0, common_1.Get)('reports/content-stats'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getContentStatistics", null);
exports.AdminController = AdminController = __decorate([
    (0, swagger_1.ApiTags)('Admin'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(entity_1.UserRole.ADMIN),
    (0, common_1.Controller)('admin'),
    __metadata("design:paramtypes", [typeof (_a = typeof admin_service_1.AdminService !== "undefined" && admin_service_1.AdminService) === "function" ? _a : Object])
], AdminController);


/***/ }),

/***/ "./src/admin/admin.module.ts":
/*!***********************************!*\
  !*** ./src/admin/admin.module.ts ***!
  \***********************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AdminModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const admin_service_1 = __webpack_require__(/*! ./admin.service */ "./src/admin/admin.service.ts");
const admin_controller_1 = __webpack_require__(/*! ./admin.controller */ "./src/admin/admin.controller.ts");
const entity_1 = __webpack_require__(/*! ../users/entities/entity */ "./src/users/entities/entity.ts");
const show_entity_1 = __webpack_require__(/*! ../shows/entities/show.entity */ "./src/shows/entities/show.entity.ts");
const review_entity_1 = __webpack_require__(/*! ../reviews/entities/review.entity */ "./src/reviews/entities/review.entity.ts");
const comment_entity_1 = __webpack_require__(/*! ../comments/entities/comment.entity */ "./src/comments/entities/comment.entity.ts");
const club_entity_1 = __webpack_require__(/*! ../clubs/entities/club.entity */ "./src/clubs/entities/club.entity.ts");
const poll_entity_1 = __webpack_require__(/*! ../polls/entities/poll.entity */ "./src/polls/entities/poll.entity.ts");
const admin_action_entity_1 = __webpack_require__(/*! ./entities/admin-action.entity */ "./src/admin/entities/admin-action.entity.ts");
const moderation_queue_entity_1 = __webpack_require__(/*! ./entities/moderation-queue.entity */ "./src/admin/entities/moderation-queue.entity.ts");
const system_log_entity_1 = __webpack_require__(/*! ./entities/system-log.entity */ "./src/admin/entities/system-log.entity.ts");
let AdminModule = class AdminModule {
};
exports.AdminModule = AdminModule;
exports.AdminModule = AdminModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                entity_1.User,
                show_entity_1.Show,
                review_entity_1.Review,
                comment_entity_1.Comment,
                club_entity_1.Club,
                poll_entity_1.Poll,
                admin_action_entity_1.AdminAction,
                moderation_queue_entity_1.ModerationQueue,
                system_log_entity_1.SystemLog,
            ])
        ],
        controllers: [admin_controller_1.AdminController],
        providers: [admin_service_1.AdminService],
        exports: [admin_service_1.AdminService],
    })
], AdminModule);


/***/ }),

/***/ "./src/admin/admin.service.ts":
/*!************************************!*\
  !*** ./src/admin/admin.service.ts ***!
  \************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var AdminService_1;
var _a, _b, _c, _d, _e, _f, _g, _h, _j;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AdminService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const typeorm_2 = __webpack_require__(/*! typeorm */ "typeorm");
const entity_1 = __webpack_require__(/*! ../users/entities/entity */ "./src/users/entities/entity.ts");
const show_entity_1 = __webpack_require__(/*! ../shows/entities/show.entity */ "./src/shows/entities/show.entity.ts");
const review_entity_1 = __webpack_require__(/*! ../reviews/entities/review.entity */ "./src/reviews/entities/review.entity.ts");
const comment_entity_1 = __webpack_require__(/*! ../comments/entities/comment.entity */ "./src/comments/entities/comment.entity.ts");
const club_entity_1 = __webpack_require__(/*! ../clubs/entities/club.entity */ "./src/clubs/entities/club.entity.ts");
const poll_entity_1 = __webpack_require__(/*! ../polls/entities/poll.entity */ "./src/polls/entities/poll.entity.ts");
const admin_action_entity_1 = __webpack_require__(/*! ./entities/admin-action.entity */ "./src/admin/entities/admin-action.entity.ts");
const moderation_queue_entity_1 = __webpack_require__(/*! ./entities/moderation-queue.entity */ "./src/admin/entities/moderation-queue.entity.ts");
const system_log_entity_1 = __webpack_require__(/*! ./entities/system-log.entity */ "./src/admin/entities/system-log.entity.ts");
const moderate_content_dto_1 = __webpack_require__(/*! ./dto/moderate-content.dto */ "./src/admin/dto/moderate-content.dto.ts");
let AdminService = AdminService_1 = class AdminService {
    constructor(userRepository, showRepository, reviewRepository, commentRepository, clubRepository, pollRepository, adminActionRepository, moderationQueueRepository, systemLogRepository) {
        this.userRepository = userRepository;
        this.showRepository = showRepository;
        this.reviewRepository = reviewRepository;
        this.commentRepository = commentRepository;
        this.clubRepository = clubRepository;
        this.pollRepository = pollRepository;
        this.adminActionRepository = adminActionRepository;
        this.moderationQueueRepository = moderationQueueRepository;
        this.systemLogRepository = systemLogRepository;
        this.logger = new common_1.Logger(AdminService_1.name);
    }
    async getDashboardStats() {
        const [totalUsers, totalShows, totalReviews, totalComments, totalClubs, totalPolls, activeUsers, pendingModeration,] = await Promise.all([
            this.userRepository.count(),
            this.showRepository.count(),
            this.reviewRepository.count(),
            this.commentRepository.count(),
            this.clubRepository.count(),
            this.pollRepository.count(),
            this.userRepository.count({ where: { isActive: true } }),
            this.moderationQueueRepository.count({ where: { status: moderation_queue_entity_1.ModerationStatus.PENDING } }),
        ]);
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        const recentActivity = {
            newUsers: await this.userRepository.count({
                where: { createdAt: (0, typeorm_2.MoreThan)(sevenDaysAgo) },
            }),
            newReviews: await this.reviewRepository.count({
                where: { createdAt: (0, typeorm_2.MoreThan)(sevenDaysAgo) },
            }),
            newComments: await this.commentRepository.count({
                where: { createdAt: (0, typeorm_2.MoreThan)(sevenDaysAgo) },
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
    async getAllUsers(page, limit, search) {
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
            queryBuilder.andWhere('(user.username ILIKE :search OR user.email ILIKE :search OR user.displayName ILIKE :search)', { search: `%${search}%` });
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
    async getUserDetails(userId) {
        const user = await this.userRepository.findOne({
            where: { id: userId },
            relations: ['watchlists', 'reviews', 'comments', 'clubMemberships'],
        });
        if (!user) {
            throw new common_1.NotFoundException(`User with ID ${userId} not found`);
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
    async toggleUserBan(userId, banned, reason) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException(`User with ID ${userId} not found`);
        }
        user.isActive = !banned;
        await this.userRepository.save(user);
        await this.logAdminAction({
            adminUserId: 1,
            targetUserId: userId,
            action: banned ? admin_action_entity_1.AdminActionType.USER_BAN : admin_action_entity_1.AdminActionType.USER_UNBAN,
            reason,
        });
        return {
            message: `User ${banned ? 'banned' : 'unbanned'} successfully`,
            user: { id: user.id, username: user.username, isActive: user.isActive }
        };
    }
    async changeUserRole(userId, newRole, reason) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException(`User with ID ${userId} not found`);
        }
        const oldRole = user.role;
        user.role = newRole;
        await this.userRepository.save(user);
        await this.logAdminAction({
            adminUserId: 1,
            targetUserId: userId,
            action: admin_action_entity_1.AdminActionType.ROLE_CHANGE,
            reason,
            metadata: { oldRole, newRole },
        });
        return {
            message: 'User role updated successfully',
            user: { id: user.id, username: user.username, role: user.role }
        };
    }
    async getModerationQueue(type, status, page = 1, limit = 20) {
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
    async moderateContent(type, id, action, reason) {
        let repository;
        let entity;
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
                throw new common_1.NotFoundException(`Invalid content type: ${type}`);
        }
        if (!entity) {
            throw new common_1.NotFoundException(`${type} with ID ${id} not found`);
        }
        switch (action) {
            case moderate_content_dto_1.ModerationAction.APPROVE:
                break;
            case moderate_content_dto_1.ModerationAction.REJECT:
            case moderate_content_dto_1.ModerationAction.DELETE:
                if (type === 'comment') {
                    entity.deleted = true;
                    entity.body = '[Content removed by moderator]';
                }
                else if (type === 'review') {
                    entity.body = '[Content removed by moderator]';
                }
                break;
        }
        await repository.save(entity);
        await this.logAdminAction({
            adminUserId: 1,
            targetEntityType: type,
            targetEntityId: id,
            action: admin_action_entity_1.AdminActionType.CONTENT_MODERATE,
            reason,
            metadata: { moderationAction: action },
        });
        return {
            message: `${type} ${action}ed successfully`,
            [type]: entity,
        };
    }
    async getPendingShows() {
        return this.showRepository.find({
            order: { createdAt: 'DESC' },
            take: 50,
        });
    }
    async approveShow(showId, approved, notes) {
        const show = await this.showRepository.findOne({ where: { id: showId } });
        if (!show) {
            throw new common_1.NotFoundException(`Show with ID ${showId} not found`);
        }
        await this.logAdminAction({
            adminUserId: 1,
            targetEntityType: 'show',
            targetEntityId: showId,
            action: approved ? admin_action_entity_1.AdminActionType.SHOW_APPROVE : admin_action_entity_1.AdminActionType.SHOW_REJECT,
            reason: notes,
        });
        return {
            message: `Show ${approved ? 'approved' : 'rejected'} successfully`,
            show: { id: show.id, title: show.title },
        };
    }
    async getAllClubs(page, limit) {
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
    async deleteClub(clubId) {
        const club = await this.clubRepository.findOne({ where: { id: clubId } });
        if (!club) {
            throw new common_1.NotFoundException(`Club with ID ${clubId} not found`);
        }
        await this.clubRepository.remove(club);
        await this.logAdminAction({
            adminUserId: 1,
            targetEntityType: 'club',
            targetEntityId: clubId,
            action: admin_action_entity_1.AdminActionType.CLUB_DELETE,
            metadata: { clubName: club.name },
        });
        return {
            message: 'Club deleted successfully',
            club: { id: clubId, name: club.name },
        };
    }
    async getAdminActions(page, limit, adminUserId) {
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
    async getSystemLogs(page, limit, filters) {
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
    async getUserActivityReport(days) {
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - days);
        const newUsers = await this.userRepository.count({
            where: { createdAt: (0, typeorm_2.MoreThan)(startDate) },
        });
        const activeUsers = await this.userRepository.count({
            where: { lastLogin: (0, typeorm_2.MoreThan)(startDate) },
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
    async logAdminAction(actionData) {
        const adminAction = this.adminActionRepository.create(actionData);
        await this.adminActionRepository.save(adminAction);
    }
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = AdminService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entity_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(show_entity_1.Show)),
    __param(2, (0, typeorm_1.InjectRepository)(review_entity_1.Review)),
    __param(3, (0, typeorm_1.InjectRepository)(comment_entity_1.Comment)),
    __param(4, (0, typeorm_1.InjectRepository)(club_entity_1.Club)),
    __param(5, (0, typeorm_1.InjectRepository)(poll_entity_1.Poll)),
    __param(6, (0, typeorm_1.InjectRepository)(admin_action_entity_1.AdminAction)),
    __param(7, (0, typeorm_1.InjectRepository)(moderation_queue_entity_1.ModerationQueue)),
    __param(8, (0, typeorm_1.InjectRepository)(system_log_entity_1.SystemLog)),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object, typeof (_b = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _b : Object, typeof (_c = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _c : Object, typeof (_d = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _d : Object, typeof (_e = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _e : Object, typeof (_f = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _f : Object, typeof (_g = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _g : Object, typeof (_h = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _h : Object, typeof (_j = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _j : Object])
], AdminService);


/***/ }),

/***/ "./src/admin/dto/approve-show.dto.ts":
/*!*******************************************!*\
  !*** ./src/admin/dto/approve-show.dto.ts ***!
  \*******************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ApproveShowDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
class ApproveShowDto {
}
exports.ApproveShowDto = ApproveShowDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: true, description: 'Whether to approve or reject the show' }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], ApproveShowDto.prototype, "approved", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Show approved for public listing',
        required: false,
        description: 'Admin notes for approval/rejection'
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ApproveShowDto.prototype, "notes", void 0);


/***/ }),

/***/ "./src/admin/dto/ban-user.dto.ts":
/*!***************************************!*\
  !*** ./src/admin/dto/ban-user.dto.ts ***!
  \***************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BanUserDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
class BanUserDto {
}
exports.BanUserDto = BanUserDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: true, description: 'Whether to ban or unban the user' }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], BanUserDto.prototype, "banned", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Violation of community guidelines',
        required: false,
        description: 'Reason for banning/unbanning'
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], BanUserDto.prototype, "reason", void 0);


/***/ }),

/***/ "./src/admin/dto/change-role.dto.ts":
/*!******************************************!*\
  !*** ./src/admin/dto/change-role.dto.ts ***!
  \******************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ChangeRoleDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const entity_1 = __webpack_require__(/*! ./src/users/entities/entity */ "./src/users/entities/entity.ts");
class ChangeRoleDto {
}
exports.ChangeRoleDto = ChangeRoleDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: entity_1.UserRole,
        example: entity_1.UserRole.MODERATOR,
        description: 'New role for the user'
    }),
    (0, class_validator_1.IsEnum)(entity_1.UserRole),
    __metadata("design:type", typeof (_a = typeof entity_1.UserRole !== "undefined" && entity_1.UserRole) === "function" ? _a : Object)
], ChangeRoleDto.prototype, "role", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Promoted for outstanding contributions',
        required: false,
        description: 'Reason for role change'
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ChangeRoleDto.prototype, "reason", void 0);


/***/ }),

/***/ "./src/admin/dto/moderate-content.dto.ts":
/*!***********************************************!*\
  !*** ./src/admin/dto/moderate-content.dto.ts ***!
  \***********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ModerateContentDto = exports.ModerationAction = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
var ModerationAction;
(function (ModerationAction) {
    ModerationAction["APPROVE"] = "approve";
    ModerationAction["REJECT"] = "reject";
    ModerationAction["FLAG"] = "flag";
    ModerationAction["DELETE"] = "delete";
})(ModerationAction || (exports.ModerationAction = ModerationAction = {}));
class ModerateContentDto {
}
exports.ModerateContentDto = ModerateContentDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: ModerationAction,
        example: ModerationAction.APPROVE,
        description: 'Action to take on the content'
    }),
    (0, class_validator_1.IsEnum)(ModerationAction),
    __metadata("design:type", String)
], ModerateContentDto.prototype, "action", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Content violates community standards',
        required: false,
        description: 'Reason for moderation action'
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], ModerateContentDto.prototype, "reason", void 0);


/***/ }),

/***/ "./src/admin/dto/system-log-filter.dto.ts":
/*!************************************************!*\
  !*** ./src/admin/dto/system-log-filter.dto.ts ***!
  \************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SystemLogFilterDto = exports.LogLevel = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
var LogLevel;
(function (LogLevel) {
    LogLevel["DEBUG"] = "debug";
    LogLevel["INFO"] = "info";
    LogLevel["WARN"] = "warn";
    LogLevel["ERROR"] = "error";
})(LogLevel || (exports.LogLevel = LogLevel = {}));
class SystemLogFilterDto {
}
exports.SystemLogFilterDto = SystemLogFilterDto;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: LogLevel, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(LogLevel),
    __metadata("design:type", String)
], SystemLogFilterDto.prototype, "level", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2025-01-01', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], SystemLogFilterDto.prototype, "startDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2025-12-31', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], SystemLogFilterDto.prototype, "endDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'user', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SystemLogFilterDto.prototype, "module", void 0);


/***/ }),

/***/ "./src/admin/entities/admin-action.entity.ts":
/*!***************************************************!*\
  !*** ./src/admin/entities/admin-action.entity.ts ***!
  \***************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AdminAction = exports.AdminActionType = void 0;
const typeorm_1 = __webpack_require__(/*! typeorm */ "typeorm");
const entity_1 = __webpack_require__(/*! ./src/users/entities/entity */ "./src/users/entities/entity.ts");
var AdminActionType;
(function (AdminActionType) {
    AdminActionType["USER_BAN"] = "user_ban";
    AdminActionType["USER_UNBAN"] = "user_unban";
    AdminActionType["ROLE_CHANGE"] = "role_change";
    AdminActionType["CONTENT_MODERATE"] = "content_moderate";
    AdminActionType["SHOW_APPROVE"] = "show_approve";
    AdminActionType["SHOW_REJECT"] = "show_reject";
    AdminActionType["CLUB_DELETE"] = "club_delete";
})(AdminActionType || (exports.AdminActionType = AdminActionType = {}));
let AdminAction = class AdminAction {
};
exports.AdminAction = AdminAction;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], AdminAction.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'admin_user_id' }),
    __metadata("design:type", Number)
], AdminAction.prototype, "adminUserId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'target_user_id', nullable: true }),
    __metadata("design:type", Number)
], AdminAction.prototype, "targetUserId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'target_entity_type', nullable: true }),
    __metadata("design:type", String)
], AdminAction.prototype, "targetEntityType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'target_entity_id', nullable: true }),
    __metadata("design:type", Number)
], AdminAction.prototype, "targetEntityId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: AdminActionType,
    }),
    __metadata("design:type", String)
], AdminAction.prototype, "action", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], AdminAction.prototype, "reason", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", typeof (_a = typeof Record !== "undefined" && Record) === "function" ? _a : Object)
], AdminAction.prototype, "metadata", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], AdminAction.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => entity_1.User),
    (0, typeorm_1.JoinColumn)({ name: 'admin_user_id' }),
    __metadata("design:type", typeof (_c = typeof entity_1.User !== "undefined" && entity_1.User) === "function" ? _c : Object)
], AdminAction.prototype, "adminUser", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => entity_1.User, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'target_user_id' }),
    __metadata("design:type", typeof (_d = typeof entity_1.User !== "undefined" && entity_1.User) === "function" ? _d : Object)
], AdminAction.prototype, "targetUser", void 0);
exports.AdminAction = AdminAction = __decorate([
    (0, typeorm_1.Entity)('admin_actions')
], AdminAction);


/***/ }),

/***/ "./src/admin/entities/moderation-queue.entity.ts":
/*!*******************************************************!*\
  !*** ./src/admin/entities/moderation-queue.entity.ts ***!
  \*******************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f, _g;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ModerationQueue = exports.ContentType = exports.ModerationStatus = void 0;
const typeorm_1 = __webpack_require__(/*! typeorm */ "typeorm");
const entity_1 = __webpack_require__(/*! ./src/users/entities/entity */ "./src/users/entities/entity.ts");
var ModerationStatus;
(function (ModerationStatus) {
    ModerationStatus["PENDING"] = "pending";
    ModerationStatus["APPROVED"] = "approved";
    ModerationStatus["REJECTED"] = "rejected";
    ModerationStatus["FLAGGED"] = "flagged";
})(ModerationStatus || (exports.ModerationStatus = ModerationStatus = {}));
var ContentType;
(function (ContentType) {
    ContentType["REVIEW"] = "review";
    ContentType["COMMENT"] = "comment";
    ContentType["SHOW"] = "show";
    ContentType["CLUB"] = "club";
    ContentType["USER_PROFILE"] = "user_profile";
})(ContentType || (exports.ContentType = ContentType = {}));
let ModerationQueue = class ModerationQueue {
};
exports.ModerationQueue = ModerationQueue;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], ModerationQueue.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ContentType,
    }),
    __metadata("design:type", String)
], ModerationQueue.prototype, "contentType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'content_id' }),
    __metadata("design:type", Number)
], ModerationQueue.prototype, "contentId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'reported_by_user_id', nullable: true }),
    __metadata("design:type", Number)
], ModerationQueue.prototype, "reportedByUserId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'content_author_id' }),
    __metadata("design:type", Number)
], ModerationQueue.prototype, "contentAuthorId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ModerationStatus,
        default: ModerationStatus.PENDING,
    }),
    __metadata("design:type", String)
], ModerationQueue.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], ModerationQueue.prototype, "reportReason", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'moderator_user_id', nullable: true }),
    __metadata("design:type", Number)
], ModerationQueue.prototype, "moderatorUserId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], ModerationQueue.prototype, "moderatorNotes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", typeof (_a = typeof Record !== "undefined" && Record) === "function" ? _a : Object)
], ModerationQueue.prototype, "contentSnapshot", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 1 }),
    __metadata("design:type", Number)
], ModerationQueue.prototype, "reportCount", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], ModerationQueue.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], ModerationQueue.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'moderated_at', type: 'timestamptz', nullable: true }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], ModerationQueue.prototype, "moderatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => entity_1.User, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'reported_by_user_id' }),
    __metadata("design:type", typeof (_e = typeof entity_1.User !== "undefined" && entity_1.User) === "function" ? _e : Object)
], ModerationQueue.prototype, "reportedByUser", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => entity_1.User),
    (0, typeorm_1.JoinColumn)({ name: 'content_author_id' }),
    __metadata("design:type", typeof (_f = typeof entity_1.User !== "undefined" && entity_1.User) === "function" ? _f : Object)
], ModerationQueue.prototype, "contentAuthor", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => entity_1.User, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'moderator_user_id' }),
    __metadata("design:type", typeof (_g = typeof entity_1.User !== "undefined" && entity_1.User) === "function" ? _g : Object)
], ModerationQueue.prototype, "moderator", void 0);
exports.ModerationQueue = ModerationQueue = __decorate([
    (0, typeorm_1.Entity)('moderation_queue')
], ModerationQueue);


/***/ }),

/***/ "./src/admin/entities/system-log.entity.ts":
/*!*************************************************!*\
  !*** ./src/admin/entities/system-log.entity.ts ***!
  \*************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SystemLog = exports.SystemLogLevel = void 0;
const typeorm_1 = __webpack_require__(/*! typeorm */ "typeorm");
var SystemLogLevel;
(function (SystemLogLevel) {
    SystemLogLevel["DEBUG"] = "debug";
    SystemLogLevel["INFO"] = "info";
    SystemLogLevel["WARN"] = "warn";
    SystemLogLevel["ERROR"] = "error";
    SystemLogLevel["FATAL"] = "fatal";
})(SystemLogLevel || (exports.SystemLogLevel = SystemLogLevel = {}));
let SystemLog = class SystemLog {
};
exports.SystemLog = SystemLog;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], SystemLog.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: SystemLogLevel,
        default: SystemLogLevel.INFO,
    }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", String)
], SystemLog.prototype, "level", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], SystemLog.prototype, "message", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 100, nullable: true }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", String)
], SystemLog.prototype, "module", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id', nullable: true }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", Number)
], SystemLog.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ip_address', length: 45, nullable: true }),
    __metadata("design:type", String)
], SystemLog.prototype, "ipAddress", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_agent', type: 'text', nullable: true }),
    __metadata("design:type", String)
], SystemLog.prototype, "userAgent", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", typeof (_a = typeof Record !== "undefined" && Record) === "function" ? _a : Object)
], SystemLog.prototype, "context", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], SystemLog.prototype, "stackTrace", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], SystemLog.prototype, "createdAt", void 0);
exports.SystemLog = SystemLog = __decorate([
    (0, typeorm_1.Entity)('system_logs')
], SystemLog);


/***/ }),

/***/ "./src/app.module.ts":
/*!***************************!*\
  !*** ./src/app.module.ts ***!
  \***************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AppModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const schedule_1 = __webpack_require__(/*! @nestjs/schedule */ "@nestjs/schedule");
const database_module_1 = __webpack_require__(/*! ./src/database/database.module */ "./src/database/database.module.ts");
const auth_module_1 = __webpack_require__(/*! ./src/auth/auth.module */ "./src/auth/auth.module.ts");
const users_module_1 = __webpack_require__(/*! ./src/users/users.module */ "./src/users/users.module.ts");
const shows_module_1 = __webpack_require__(/*! ./src/shows/shows.module */ "./src/shows/shows.module.ts");
const watchlist_module_1 = __webpack_require__(/*! ./src/watchlist/watchlist.module */ "./src/watchlist/watchlist.module.ts");
const clubs_module_1 = __webpack_require__(/*! ./src/clubs/clubs.module */ "./src/clubs/clubs.module.ts");
const polls_module_1 = __webpack_require__(/*! ./src/polls/polls.module */ "./src/polls/polls.module.ts");
const reviews_module_1 = __webpack_require__(/*! ./reviews/reviews.module */ "./src/reviews/reviews.module.ts");
const comments_module_1 = __webpack_require__(/*! ./src/comments/comments.module */ "./src/comments/comments.module.ts");
const reminders_module_1 = __webpack_require__(/*! ./src/reminders/reminders.module */ "./src/reminders/reminders.module.ts");
const admin_module_1 = __webpack_require__(/*! ./src/admin/admin.module */ "./src/admin/admin.module.ts");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: '.env',
            }),
            schedule_1.ScheduleModule.forRoot(),
            database_module_1.DatabaseModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            shows_module_1.ShowsModule,
            watchlist_module_1.WatchlistModule,
            clubs_module_1.ClubsModule,
            polls_module_1.PollsModule,
            reviews_module_1.ReviewsModule,
            comments_module_1.CommentsModule,
            reminders_module_1.RemindersModule,
            admin_module_1.AdminModule,
        ],
    })
], AppModule);


/***/ }),

/***/ "./src/auth/auth.controller.ts":
/*!*************************************!*\
  !*** ./src/auth/auth.controller.ts ***!
  \*************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AuthController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const passport_1 = __webpack_require__(/*! @nestjs/passport */ "@nestjs/passport");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const auth_service_1 = __webpack_require__(/*! ./auth.service */ "./src/auth/auth.service.ts");
const login_dto_1 = __webpack_require__(/*! ./dto/login.dto */ "./src/auth/dto/login.dto.ts");
const register_dto_1 = __webpack_require__(/*! ./dto/register.dto */ "./src/auth/dto/register.dto.ts");
let AuthController = class AuthController {
    constructor(authService) {
        this.authService = authService;
    }
    async register(registerDto) {
        return this.authService.register(registerDto);
    }
    async login(loginDto, req) {
        return this.authService.login(req.user);
    }
    async refresh(body) {
        return this.authService.refreshToken(body.refreshToken);
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Register a new user' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'User successfully registered' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Bad request' }),
    (0, common_1.Post)('register'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof register_dto_1.RegisterDto !== "undefined" && register_dto_1.RegisterDto) === "function" ? _b : Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "register", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Login user' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'User successfully logged in' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Invalid credentials' }),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('local')),
    (0, common_1.Post)('login'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_c = typeof login_dto_1.LoginDto !== "undefined" && login_dto_1.LoginDto) === "function" ? _c : Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Refresh access token' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Token refreshed successfully' }),
    (0, common_1.Post)('refresh'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "refresh", null);
exports.AuthController = AuthController = __decorate([
    (0, swagger_1.ApiTags)('Authentication'),
    (0, common_1.Controller)('auth'),
    __metadata("design:paramtypes", [typeof (_a = typeof auth_service_1.AuthService !== "undefined" && auth_service_1.AuthService) === "function" ? _a : Object])
], AuthController);


/***/ }),

/***/ "./src/auth/auth.module.ts":
/*!*********************************!*\
  !*** ./src/auth/auth.module.ts ***!
  \*********************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AuthModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const jwt_1 = __webpack_require__(/*! @nestjs/jwt */ "@nestjs/jwt");
const passport_1 = __webpack_require__(/*! @nestjs/passport */ "@nestjs/passport");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const auth_service_1 = __webpack_require__(/*! ./auth.service */ "./src/auth/auth.service.ts");
const auth_controller_1 = __webpack_require__(/*! ./auth.controller */ "./src/auth/auth.controller.ts");
const entity_1 = __webpack_require__(/*! ./src/users/entities/entity */ "./src/users/entities/entity.ts");
const local_strategy_1 = __webpack_require__(/*! ./strategies/local.strategy */ "./src/auth/strategies/local.strategy.ts");
const jwt_strategy_1 = __webpack_require__(/*! ./strategies/jwt.strategy */ "./src/auth/strategies/jwt.strategy.ts");
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([entity_1.User]),
            passport_1.PassportModule,
            jwt_1.JwtModule.registerAsync({
                imports: [config_1.ConfigModule],
                useFactory: async (configService) => ({
                    secret: configService.get('JWT_SECRET'),
                    signOptions: { expiresIn: configService.get('JWT_EXPIRES_IN') },
                }),
                inject: [config_1.ConfigService],
            }),
        ],
        controllers: [auth_controller_1.AuthController],
        providers: [auth_service_1.AuthService, local_strategy_1.LocalStrategy, jwt_strategy_1.JwtStrategy],
        exports: [auth_service_1.AuthService],
    })
], AuthModule);


/***/ }),

/***/ "./src/auth/auth.service.ts":
/*!**********************************!*\
  !*** ./src/auth/auth.service.ts ***!
  \**********************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AuthService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const jwt_1 = __webpack_require__(/*! @nestjs/jwt */ "@nestjs/jwt");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const typeorm_2 = __webpack_require__(/*! typeorm */ "typeorm");
const bcrypt = __webpack_require__(/*! bcryptjs */ "bcryptjs");
const entity_1 = __webpack_require__(/*! ../users/entities/entity */ "./src/users/entities/entity.ts");
let AuthService = class AuthService {
    constructor(userRepository, jwtService) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
    }
    async validateUser(email, password) {
        const user = await this.userRepository.findOne({ where: { email } });
        if (user && await bcrypt.compare(password, user.hashedPassword)) {
            const { hashedPassword, ...result } = user;
            return result;
        }
        return null;
    }
    async register(registerDto) {
        const { email, username, password, ...rest } = registerDto;
        const existingUser = await this.userRepository.findOne({
            where: [{ email }, { username }],
        });
        if (existingUser) {
            throw new common_1.ConflictException('User with this email or username already exists');
        }
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        const user = this.userRepository.create({
            email,
            username,
            hashedPassword,
            ...rest,
        });
        const savedUser = await this.userRepository.save(user);
        const tokens = await this.generateTokens(savedUser);
        const { hashedPassword: _, ...userWithoutPassword } = savedUser;
        return {
            user: userWithoutPassword,
            ...tokens,
        };
    }
    async login(user) {
        await this.userRepository.update(user.id, { lastLogin: new Date() });
        const tokens = await this.generateTokens(user);
        return {
            user,
            ...tokens,
        };
    }
    async refreshToken(refreshToken) {
        try {
            const payload = this.jwtService.verify(refreshToken);
            const user = await this.userRepository.findOne({ where: { id: payload.sub } });
            if (!user) {
                throw new common_1.UnauthorizedException('User not found');
            }
            return this.generateTokens(user);
        }
        catch (error) {
            throw new common_1.UnauthorizedException('Invalid refresh token');
        }
    }
    async generateTokens(user) {
        const payload = { email: user.email, sub: user.id, role: user.role };
        return {
            accessToken: this.jwtService.sign(payload, { expiresIn: '15m' }),
            refreshToken: this.jwtService.sign(payload, { expiresIn: '7d' }),
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entity_1.User)),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object, typeof (_b = typeof jwt_1.JwtService !== "undefined" && jwt_1.JwtService) === "function" ? _b : Object])
], AuthService);


/***/ }),

/***/ "./src/auth/dto/login.dto.ts":
/*!***********************************!*\
  !*** ./src/auth/dto/login.dto.ts ***!
  \***********************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.LoginDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
class LoginDto {
}
exports.LoginDto = LoginDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'user@example.com' }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], LoginDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'password123' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MinLength)(6),
    __metadata("design:type", String)
], LoginDto.prototype, "password", void 0);


/***/ }),

/***/ "./src/auth/dto/register.dto.ts":
/*!**************************************!*\
  !*** ./src/auth/dto/register.dto.ts ***!
  \**************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RegisterDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
class RegisterDto {
}
exports.RegisterDto = RegisterDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'john_doe' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MinLength)(3),
    (0, class_validator_1.MaxLength)(50),
    __metadata("design:type", String)
], RegisterDto.prototype, "username", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'user@example.com' }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], RegisterDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'password123' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MinLength)(6),
    __metadata("design:type", String)
], RegisterDto.prototype, "password", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'John Doe', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], RegisterDto.prototype, "displayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], RegisterDto.prototype, "bio", void 0);


/***/ }),

/***/ "./src/auth/guards/jwt-auth.guard.ts":
/*!*******************************************!*\
  !*** ./src/auth/guards/jwt-auth.guard.ts ***!
  \*******************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.JwtAuthGuard = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const passport_1 = __webpack_require__(/*! @nestjs/passport */ "@nestjs/passport");
let JwtAuthGuard = class JwtAuthGuard extends (0, passport_1.AuthGuard)('jwt') {
};
exports.JwtAuthGuard = JwtAuthGuard;
exports.JwtAuthGuard = JwtAuthGuard = __decorate([
    (0, common_1.Injectable)()
], JwtAuthGuard);


/***/ }),

/***/ "./src/auth/guards/roles.guard.ts":
/*!****************************************!*\
  !*** ./src/auth/guards/roles.guard.ts ***!
  \****************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RolesGuard = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
let RolesGuard = class RolesGuard {
    constructor(reflector) {
        this.reflector = reflector;
    }
    canActivate(context) {
        const requiredRoles = this.reflector.get('roles', context.getHandler());
        if (!requiredRoles) {
            return true;
        }
        const request = context.switchToHttp().getRequest();
        const user = request.user;
        return requiredRoles.some((role) => user.role === role);
    }
};
exports.RolesGuard = RolesGuard;
exports.RolesGuard = RolesGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof core_1.Reflector !== "undefined" && core_1.Reflector) === "function" ? _a : Object])
], RolesGuard);


/***/ }),

/***/ "./src/auth/strategies/jwt.strategy.ts":
/*!*********************************************!*\
  !*** ./src/auth/strategies/jwt.strategy.ts ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.JwtStrategy = void 0;
const passport_jwt_1 = __webpack_require__(/*! passport-jwt */ "passport-jwt");
const passport_1 = __webpack_require__(/*! @nestjs/passport */ "@nestjs/passport");
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
let JwtStrategy = class JwtStrategy extends (0, passport_1.PassportStrategy)(passport_jwt_1.Strategy) {
    constructor(configService) {
        super({
            jwtFromRequest: passport_jwt_1.ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.get('JWT_SECRET'),
        });
    }
    async validate(payload) {
        return { id: payload.sub, email: payload.email, role: payload.role };
    }
};
exports.JwtStrategy = JwtStrategy;
exports.JwtStrategy = JwtStrategy = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object])
], JwtStrategy);


/***/ }),

/***/ "./src/auth/strategies/local.strategy.ts":
/*!***********************************************!*\
  !*** ./src/auth/strategies/local.strategy.ts ***!
  \***********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.LocalStrategy = void 0;
const passport_local_1 = __webpack_require__(/*! passport-local */ "passport-local");
const passport_1 = __webpack_require__(/*! @nestjs/passport */ "@nestjs/passport");
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const auth_service_1 = __webpack_require__(/*! ../auth.service */ "./src/auth/auth.service.ts");
let LocalStrategy = class LocalStrategy extends (0, passport_1.PassportStrategy)(passport_local_1.Strategy) {
    constructor(authService) {
        super({ usernameField: 'email' });
        this.authService = authService;
    }
    async validate(email, password) {
        const user = await this.authService.validateUser(email, password);
        if (!user) {
            throw new common_1.UnauthorizedException();
        }
        return user;
    }
};
exports.LocalStrategy = LocalStrategy;
exports.LocalStrategy = LocalStrategy = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof auth_service_1.AuthService !== "undefined" && auth_service_1.AuthService) === "function" ? _a : Object])
], LocalStrategy);


/***/ }),

/***/ "./src/clubs/clubs.controller.ts":
/*!***************************************!*\
  !*** ./src/clubs/clubs.controller.ts ***!
  \***************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ClubsController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const clubs_service_1 = __webpack_require__(/*! ./clubs.service */ "./src/clubs/clubs.service.ts");
const create_club_dto_1 = __webpack_require__(/*! ./dto/create-club.dto */ "./src/clubs/dto/create-club.dto.ts");
const create_poll_dto_1 = __webpack_require__(/*! ../polls/dto/create-poll.dto */ "./src/polls/dto/create-poll.dto.ts");
const jwt_auth_guard_1 = __webpack_require__(/*! ../auth/guards/jwt-auth.guard */ "./src/auth/guards/jwt-auth.guard.ts");
let ClubsController = class ClubsController {
    constructor(clubsService) {
        this.clubsService = clubsService;
    }
    findAll() {
        return this.clubsService.findAll();
    }
    findOne(id) {
        return this.clubsService.findOne(+id);
    }
    create(createClubDto, req) {
        return this.clubsService.create(req.user.id, createClubDto);
    }
    join(id, req) {
        return this.clubsService.joinClub(+id, req.user.id);
    }
    leave(id, req) {
        return this.clubsService.leaveClub(+id, req.user.id);
    }
    getPolls(id) {
        return this.clubsService.getPolls(+id);
    }
    createPoll(id, createPollDto, req) {
        return this.clubsService.createPoll(+id, req.user.id, createPollDto);
    }
};
exports.ClubsController = ClubsController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get all public clubs' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'List of public clubs' }),
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ClubsController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get club details' }),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ClubsController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Create a new club' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof create_club_dto_1.CreateClubDto !== "undefined" && create_club_dto_1.CreateClubDto) === "function" ? _b : Object, Object]),
    __metadata("design:returntype", void 0)
], ClubsController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Join a club' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Post)(':id/join'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ClubsController.prototype, "join", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Leave a club' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Post)(':id/leave'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ClubsController.prototype, "leave", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get polls for a club' }),
    (0, common_1.Get)(':id/polls'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ClubsController.prototype, "getPolls", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Create a poll in a club' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Post)(':id/polls'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_c = typeof create_poll_dto_1.CreatePollDto !== "undefined" && create_poll_dto_1.CreatePollDto) === "function" ? _c : Object, Object]),
    __metadata("design:returntype", void 0)
], ClubsController.prototype, "createPoll", null);
exports.ClubsController = ClubsController = __decorate([
    (0, swagger_1.ApiTags)('Clubs'),
    (0, common_1.Controller)('clubs'),
    __metadata("design:paramtypes", [typeof (_a = typeof clubs_service_1.ClubsService !== "undefined" && clubs_service_1.ClubsService) === "function" ? _a : Object])
], ClubsController);


/***/ }),

/***/ "./src/clubs/clubs.module.ts":
/*!***********************************!*\
  !*** ./src/clubs/clubs.module.ts ***!
  \***********************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ClubsModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const clubs_service_1 = __webpack_require__(/*! ./clubs.service */ "./src/clubs/clubs.service.ts");
const clubs_controller_1 = __webpack_require__(/*! ./clubs.controller */ "./src/clubs/clubs.controller.ts");
const club_entity_1 = __webpack_require__(/*! ./entities/club.entity */ "./src/clubs/entities/club.entity.ts");
const club_member_entity_1 = __webpack_require__(/*! ./entities/club-member.entity */ "./src/clubs/entities/club-member.entity.ts");
const poll_entity_1 = __webpack_require__(/*! ../polls/entities/poll.entity */ "./src/polls/entities/poll.entity.ts");
const polls_service_1 = __webpack_require__(/*! ../polls/polls.service */ "./src/polls/polls.service.ts");
const poll_vote_entity_1 = __webpack_require__(/*! ../polls/entities/poll-vote.entity */ "./src/polls/entities/poll-vote.entity.ts");
let ClubsModule = class ClubsModule {
};
exports.ClubsModule = ClubsModule;
exports.ClubsModule = ClubsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([club_entity_1.Club, club_member_entity_1.ClubMember, poll_entity_1.Poll, poll_vote_entity_1.PollVote])],
        controllers: [clubs_controller_1.ClubsController],
        providers: [clubs_service_1.ClubsService, polls_service_1.PollsService],
        exports: [clubs_service_1.ClubsService],
    })
], ClubsModule);


/***/ }),

/***/ "./src/clubs/clubs.service.ts":
/*!************************************!*\
  !*** ./src/clubs/clubs.service.ts ***!
  \************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ClubsService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const typeorm_2 = __webpack_require__(/*! typeorm */ "typeorm");
const club_entity_1 = __webpack_require__(/*! ./entities/club.entity */ "./src/clubs/entities/club.entity.ts");
const club_member_entity_1 = __webpack_require__(/*! ./entities/club-member.entity */ "./src/clubs/entities/club-member.entity.ts");
const poll_entity_1 = __webpack_require__(/*! ../polls/entities/poll.entity */ "./src/polls/entities/poll.entity.ts");
const polls_service_1 = __webpack_require__(/*! ../polls/polls.service */ "./src/polls/polls.service.ts");
let ClubsService = class ClubsService {
    constructor(clubRepository, clubMemberRepository, pollRepository, pollsService) {
        this.clubRepository = clubRepository;
        this.clubMemberRepository = clubMemberRepository;
        this.pollRepository = pollRepository;
        this.pollsService = pollsService;
    }
    async findAll() {
        return this.clubRepository.find({
            where: { visibility: club_entity_1.ClubVisibility.PUBLIC },
            relations: ['owner', 'members', 'members.user'],
        });
    }
    async findOne(id) {
        const club = await this.clubRepository.findOne({
            where: { id },
            relations: ['owner', 'members', 'members.user', 'polls'],
        });
        if (!club) {
            throw new common_1.NotFoundException(`Club with ID ${id} not found`);
        }
        return club;
    }
    async create(ownerId, createClubDto) {
        const existingClub = await this.clubRepository.findOne({
            where: { slug: createClubDto.slug },
        });
        if (existingClub) {
            throw new common_1.ConflictException('Club with this slug already exists');
        }
        const club = this.clubRepository.create({
            ...createClubDto,
            ownerId,
        });
        const savedClub = await this.clubRepository.save(club);
        const ownerMember = this.clubMemberRepository.create({
            clubId: savedClub.id,
            userId: ownerId,
            role: club_member_entity_1.ClubRole.OWNER,
        });
        await this.clubMemberRepository.save(ownerMember);
        return savedClub;
    }
    async joinClub(clubId, userId) {
        const club = await this.findOne(clubId);
        const existingMember = await this.clubMemberRepository.findOne({
            where: { clubId, userId },
        });
        if (existingMember) {
            throw new common_1.ConflictException('User is already a member of this club');
        }
        const member = this.clubMemberRepository.create({
            clubId,
            userId,
            role: club_member_entity_1.ClubRole.MEMBER,
        });
        await this.clubMemberRepository.save(member);
        return { message: 'Successfully joined the club' };
    }
    async leaveClub(clubId, userId) {
        const member = await this.clubMemberRepository.findOne({
            where: { clubId, userId },
        });
        if (!member) {
            throw new common_1.NotFoundException('User is not a member of this club');
        }
        if (member.role === club_member_entity_1.ClubRole.OWNER) {
            throw new common_1.ConflictException('Club owner cannot leave the club');
        }
        await this.clubMemberRepository.remove(member);
        return { message: 'Successfully left the club' };
    }
    async getPolls(clubId) {
        return this.pollRepository.find({
            where: { clubId },
            relations: ['creator', 'show', 'episode'],
            order: { createdAt: 'DESC' },
        });
    }
    async createPoll(clubId, userId, createPollDto) {
        const member = await this.clubMemberRepository.findOne({
            where: { clubId, userId },
        });
        if (!member) {
            throw new common_1.NotFoundException('User is not a member of this club');
        }
        const poll = this.pollRepository.create({
            clubId,
            createdBy: userId,
            ...createPollDto,
        });
        return this.pollRepository.save(poll);
    }
};
exports.ClubsService = ClubsService;
exports.ClubsService = ClubsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(club_entity_1.Club)),
    __param(1, (0, typeorm_1.InjectRepository)(club_member_entity_1.ClubMember)),
    __param(2, (0, typeorm_1.InjectRepository)(poll_entity_1.Poll)),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object, typeof (_b = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _b : Object, typeof (_c = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _c : Object, typeof (_d = typeof polls_service_1.PollsService !== "undefined" && polls_service_1.PollsService) === "function" ? _d : Object])
], ClubsService);


/***/ }),

/***/ "./src/clubs/dto/create-club.dto.ts":
/*!******************************************!*\
  !*** ./src/clubs/dto/create-club.dto.ts ***!
  \******************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateClubDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const club_entity_1 = __webpack_require__(/*! ../entities/club.entity */ "./src/clubs/entities/club.entity.ts");
class CreateClubDto {
}
exports.CreateClubDto = CreateClubDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Attack on Titan Fans' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(150),
    __metadata("design:type", String)
], CreateClubDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'aot-fans' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(150),
    __metadata("design:type", String)
], CreateClubDto.prototype, "slug", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateClubDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: club_entity_1.ClubVisibility,
        default: club_entity_1.ClubVisibility.PUBLIC,
        required: false
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(club_entity_1.ClubVisibility),
    __metadata("design:type", typeof (_a = typeof club_entity_1.ClubVisibility !== "undefined" && club_entity_1.ClubVisibility) === "function" ? _a : Object)
], CreateClubDto.prototype, "visibility", void 0);


/***/ }),

/***/ "./src/clubs/entities/club-member.entity.ts":
/*!**************************************************!*\
  !*** ./src/clubs/entities/club-member.entity.ts ***!
  \**************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ClubMember = exports.ClubRole = void 0;
const typeorm_1 = __webpack_require__(/*! typeorm */ "typeorm");
const club_entity_1 = __webpack_require__(/*! ./club.entity */ "./src/clubs/entities/club.entity.ts");
const entity_1 = __webpack_require__(/*! ../../users/entities/entity */ "./src/users/entities/entity.ts");
var ClubRole;
(function (ClubRole) {
    ClubRole["MEMBER"] = "member";
    ClubRole["MODERATOR"] = "moderator";
    ClubRole["OWNER"] = "owner";
})(ClubRole || (exports.ClubRole = ClubRole = {}));
let ClubMember = class ClubMember {
};
exports.ClubMember = ClubMember;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], ClubMember.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'club_id' }),
    __metadata("design:type", Number)
], ClubMember.prototype, "clubId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id' }),
    __metadata("design:type", Number)
], ClubMember.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ClubRole,
        default: ClubRole.MEMBER,
    }),
    __metadata("design:type", String)
], ClubMember.prototype, "role", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'joined_at' }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], ClubMember.prototype, "joinedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => club_entity_1.Club, (club) => club.members, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'club_id' }),
    __metadata("design:type", typeof (_b = typeof club_entity_1.Club !== "undefined" && club_entity_1.Club) === "function" ? _b : Object)
], ClubMember.prototype, "club", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => entity_1.User, (user) => user.clubMemberships, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'user_id' }),
    __metadata("design:type", typeof (_c = typeof entity_1.User !== "undefined" && entity_1.User) === "function" ? _c : Object)
], ClubMember.prototype, "user", void 0);
exports.ClubMember = ClubMember = __decorate([
    (0, typeorm_1.Entity)('club_members'),
    (0, typeorm_1.Unique)(['clubId', 'userId'])
], ClubMember);


/***/ }),

/***/ "./src/clubs/entities/club.entity.ts":
/*!*******************************************!*\
  !*** ./src/clubs/entities/club.entity.ts ***!
  \*******************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Club = exports.ClubVisibility = void 0;
const typeorm_1 = __webpack_require__(/*! typeorm */ "typeorm");
const entity_1 = __webpack_require__(/*! ../../users/entities/entity */ "./src/users/entities/entity.ts");
const club_member_entity_1 = __webpack_require__(/*! ./club-member.entity */ "./src/clubs/entities/club-member.entity.ts");
const poll_entity_1 = __webpack_require__(/*! ../../polls/entities/poll.entity */ "./src/polls/entities/poll.entity.ts");
var ClubVisibility;
(function (ClubVisibility) {
    ClubVisibility["PUBLIC"] = "public";
    ClubVisibility["PRIVATE"] = "private";
    ClubVisibility["SECRET"] = "secret";
})(ClubVisibility || (exports.ClubVisibility = ClubVisibility = {}));
let Club = class Club {
};
exports.Club = Club;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Club.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 150 }),
    __metadata("design:type", String)
], Club.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true, length: 150 }),
    __metadata("design:type", String)
], Club.prototype, "slug", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Club.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ClubVisibility,
        default: ClubVisibility.PUBLIC,
    }),
    __metadata("design:type", String)
], Club.prototype, "visibility", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'owner_id' }),
    __metadata("design:type", Number)
], Club.prototype, "ownerId", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], Club.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', default: {} }),
    __metadata("design:type", typeof (_b = typeof Record !== "undefined" && Record) === "function" ? _b : Object)
], Club.prototype, "metadata", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => entity_1.User),
    (0, typeorm_1.JoinColumn)({ name: 'owner_id' }),
    __metadata("design:type", typeof (_c = typeof entity_1.User !== "undefined" && entity_1.User) === "function" ? _c : Object)
], Club.prototype, "owner", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => club_member_entity_1.ClubMember, (member) => member.club, { cascade: true }),
    __metadata("design:type", Array)
], Club.prototype, "members", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => poll_entity_1.Poll, (poll) => poll.club),
    __metadata("design:type", Array)
], Club.prototype, "polls", void 0);
exports.Club = Club = __decorate([
    (0, typeorm_1.Entity)('clubs')
], Club);


/***/ }),

/***/ "./src/comments/comments.controller.ts":
/*!*********************************************!*\
  !*** ./src/comments/comments.controller.ts ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CommentsController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const comments_service_1 = __webpack_require__(/*! ./src/comments/comments.service */ "./src/comments/comments.service.ts");
const create_comment_dto_1 = __webpack_require__(/*! ./dto/create-comment.dto */ "./src/comments/dto/create-comment.dto.ts");
const jwt_auth_guard_1 = __webpack_require__(/*! ../auth/guards/jwt-auth.guard */ "./src/auth/guards/jwt-auth.guard.ts");
let CommentsController = class CommentsController {
    constructor(commentsService) {
        this.commentsService = commentsService;
    }
    findAll(reviewId, showId) {
        if (reviewId) {
            return this.commentsService.findByReview(+reviewId);
        }
        if (showId) {
            return this.commentsService.findByShow(+showId);
        }
        return this.commentsService.findAll();
    }
    findOne(id) {
        return this.commentsService.findOne(+id);
    }
    create(createCommentDto, req) {
        return this.commentsService.create(req.user.id, createCommentDto);
    }
    update(id, updateCommentDto, req) {
        return this.commentsService.update(+id, req.user.id, updateCommentDto);
    }
    remove(id, req) {
        return this.commentsService.remove(+id, req.user.id);
    }
    getReplies(id) {
        return this.commentsService.getReplies(+id);
    }
};
exports.CommentsController = CommentsController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get comments for a review' }),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('reviewId')),
    __param(1, (0, common_1.Query)('showId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], CommentsController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get comment by ID' }),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CommentsController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Create a comment' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof create_comment_dto_1.CreateCommentDto !== "undefined" && create_comment_dto_1.CreateCommentDto) === "function" ? _b : Object, Object]),
    __metadata("design:returntype", void 0)
], CommentsController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Update comment' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_c = typeof Partial !== "undefined" && Partial) === "function" ? _c : Object, Object]),
    __metadata("design:returntype", void 0)
], CommentsController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Delete comment' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], CommentsController.prototype, "remove", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get replies to a comment' }),
    (0, common_1.Get)(':id/replies'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CommentsController.prototype, "getReplies", null);
exports.CommentsController = CommentsController = __decorate([
    (0, swagger_1.ApiTags)('Comments'),
    (0, common_1.Controller)('comments'),
    __metadata("design:paramtypes", [typeof (_a = typeof comments_service_1.CommentsService !== "undefined" && comments_service_1.CommentsService) === "function" ? _a : Object])
], CommentsController);


/***/ }),

/***/ "./src/comments/comments.module.ts":
/*!*****************************************!*\
  !*** ./src/comments/comments.module.ts ***!
  \*****************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CommentsModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const comments_service_1 = __webpack_require__(/*! ./comments.service */ "./src/comments/comments.service.ts");
const comments_controller_1 = __webpack_require__(/*! ./comments.controller */ "./src/comments/comments.controller.ts");
const comment_entity_1 = __webpack_require__(/*! ./entities/comment.entity */ "./src/comments/entities/comment.entity.ts");
let CommentsModule = class CommentsModule {
};
exports.CommentsModule = CommentsModule;
exports.CommentsModule = CommentsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([comment_entity_1.Comment])],
        controllers: [comments_controller_1.CommentsController],
        providers: [comments_service_1.CommentsService],
        exports: [comments_service_1.CommentsService],
    })
], CommentsModule);


/***/ }),

/***/ "./src/comments/comments.service.ts":
/*!******************************************!*\
  !*** ./src/comments/comments.service.ts ***!
  \******************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CommentsService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const typeorm_2 = __webpack_require__(/*! typeorm */ "typeorm");
const comment_entity_1 = __webpack_require__(/*! ./entities/comment.entity */ "./src/comments/entities/comment.entity.ts");
let CommentsService = class CommentsService {
    constructor(commentRepository) {
        this.commentRepository = commentRepository;
    }
    async findAll() {
        return this.commentRepository.find({
            relations: ['user', 'review', 'show', 'parentComment', 'replies'],
            order: { createdAt: 'DESC' },
        });
    }
    async findByReview(reviewId) {
        return this.commentRepository.find({
            where: { reviewId },
            relations: ['user', 'parentComment', 'replies'],
            order: { createdAt: 'ASC' },
        });
    }
    async findByShow(showId) {
        return this.commentRepository.find({
            where: { showId },
            relations: ['user', 'parentComment', 'replies'],
            order: { createdAt: 'DESC' },
        });
    }
    async findOne(id) {
        const comment = await this.commentRepository.findOne({
            where: { id },
            relations: ['user', 'review', 'show', 'parentComment', 'replies', 'replies.user'],
        });
        if (!comment) {
            throw new common_1.NotFoundException(`Comment with ID ${id} not found`);
        }
        return comment;
    }
    async create(userId, createCommentDto) {
        const comment = this.commentRepository.create({
            userId,
            ...createCommentDto,
        });
        return this.commentRepository.save(comment);
    }
    async update(id, userId, updateCommentDto) {
        const comment = await this.commentRepository.findOne({ where: { id } });
        if (!comment) {
            throw new common_1.NotFoundException(`Comment with ID ${id} not found`);
        }
        if (comment.userId !== userId) {
            throw new common_1.ForbiddenException('You can only update your own comments');
        }
        Object.assign(comment, updateCommentDto);
        return this.commentRepository.save(comment);
    }
    async remove(id, userId) {
        const comment = await this.commentRepository.findOne({ where: { id } });
        if (!comment) {
            throw new common_1.NotFoundException(`Comment with ID ${id} not found`);
        }
        if (comment.userId !== userId) {
            throw new common_1.ForbiddenException('You can only delete your own comments');
        }
        comment.deleted = true;
        comment.body = '[This comment has been deleted]';
        await this.commentRepository.save(comment);
        return { message: 'Comment deleted successfully' };
    }
    async getReplies(parentCommentId) {
        return this.commentRepository.find({
            where: { parentCommentId },
            relations: ['user', 'replies'],
            order: { createdAt: 'ASC' },
        });
    }
};
exports.CommentsService = CommentsService;
exports.CommentsService = CommentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(comment_entity_1.Comment)),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object])
], CommentsService);


/***/ }),

/***/ "./src/comments/dto/create-comment.dto.ts":
/*!************************************************!*\
  !*** ./src/comments/dto/create-comment.dto.ts ***!
  \************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateCommentDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
class CreateCommentDto {
}
exports.CreateCommentDto = CreateCommentDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Great review! I totally agree.' }),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateCommentDto.prototype, "body", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateCommentDto.prototype, "parentCommentId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateCommentDto.prototype, "reviewId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateCommentDto.prototype, "showId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateCommentDto.prototype, "episodeId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: false, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateCommentDto.prototype, "spoiler", void 0);


/***/ }),

/***/ "./src/comments/entities/comment.entity.ts":
/*!*************************************************!*\
  !*** ./src/comments/entities/comment.entity.ts ***!
  \*************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Comment = void 0;
const typeorm_1 = __webpack_require__(/*! typeorm */ "typeorm");
const entity_1 = __webpack_require__(/*! ../../users/entities/entity */ "./src/users/entities/entity.ts");
const review_entity_1 = __webpack_require__(/*! ../../reviews/entities/review.entity */ "./src/reviews/entities/review.entity.ts");
const show_entity_1 = __webpack_require__(/*! ../../shows/entities/show.entity */ "./src/shows/entities/show.entity.ts");
const episode_entity_1 = __webpack_require__(/*! ../../shows/entities/episode.entity */ "./src/shows/entities/episode.entity.ts");
let Comment = class Comment {
};
exports.Comment = Comment;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Comment.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id' }),
    __metadata("design:type", Number)
], Comment.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'parent_comment_id', nullable: true }),
    __metadata("design:type", Number)
], Comment.prototype, "parentCommentId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'review_id', nullable: true }),
    __metadata("design:type", Number)
], Comment.prototype, "reviewId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'show_id', nullable: true }),
    __metadata("design:type", Number)
], Comment.prototype, "showId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'episode_id', nullable: true }),
    __metadata("design:type", Number)
], Comment.prototype, "episodeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Comment.prototype, "body", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Comment.prototype, "spoiler", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Comment.prototype, "deleted", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], Comment.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'edited_at' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], Comment.prototype, "editedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => entity_1.User, (user) => user.comments),
    (0, typeorm_1.JoinColumn)({ name: 'user_id' }),
    __metadata("design:type", typeof (_c = typeof entity_1.User !== "undefined" && entity_1.User) === "function" ? _c : Object)
], Comment.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Comment, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'parent_comment_id' }),
    __metadata("design:type", Comment)
], Comment.prototype, "parentComment", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Comment, (comment) => comment.parentComment),
    __metadata("design:type", Array)
], Comment.prototype, "replies", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => review_entity_1.Review, (review) => review.comments, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'review_id' }),
    __metadata("design:type", typeof (_d = typeof review_entity_1.Review !== "undefined" && review_entity_1.Review) === "function" ? _d : Object)
], Comment.prototype, "review", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => show_entity_1.Show),
    (0, typeorm_1.JoinColumn)({ name: 'show_id' }),
    __metadata("design:type", typeof (_e = typeof show_entity_1.Show !== "undefined" && show_entity_1.Show) === "function" ? _e : Object)
], Comment.prototype, "show", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => episode_entity_1.Episode),
    (0, typeorm_1.JoinColumn)({ name: 'episode_id' }),
    __metadata("design:type", typeof (_f = typeof episode_entity_1.Episode !== "undefined" && episode_entity_1.Episode) === "function" ? _f : Object)
], Comment.prototype, "episode", void 0);
exports.Comment = Comment = __decorate([
    (0, typeorm_1.Entity)('comments')
], Comment);


/***/ }),

/***/ "./src/common/decorators/roles.decorator.ts":
/*!**************************************************!*\
  !*** ./src/common/decorators/roles.decorator.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Roles = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const Roles = (...roles) => (0, common_1.SetMetadata)('roles', roles);
exports.Roles = Roles;


/***/ }),

/***/ "./src/common/filters/http-exception.filter.ts":
/*!*****************************************************!*\
  !*** ./src/common/filters/http-exception.filter.ts ***!
  \*****************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.HttpExceptionFilter = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
let HttpExceptionFilter = class HttpExceptionFilter {
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const status = exception.getStatus();
        const message = exception.message;
        response.status(status).json({
            statusCode: status,
            message,
            timestamp: new Date().toISOString(),
        });
    }
};
exports.HttpExceptionFilter = HttpExceptionFilter;
exports.HttpExceptionFilter = HttpExceptionFilter = __decorate([
    (0, common_1.Catch)(common_1.HttpException)
], HttpExceptionFilter);


/***/ }),

/***/ "./src/common/interceptors/transform.interceptor.ts":
/*!**********************************************************!*\
  !*** ./src/common/interceptors/transform.interceptor.ts ***!
  \**********************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TransformInterceptor = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const operators_1 = __webpack_require__(/*! rxjs/operators */ "rxjs/operators");
let TransformInterceptor = class TransformInterceptor {
    intercept(context, next) {
        return next.handle().pipe((0, operators_1.map)((data) => ({
            data,
            status: context.switchToHttp().getResponse().statusCode,
        })));
    }
};
exports.TransformInterceptor = TransformInterceptor;
exports.TransformInterceptor = TransformInterceptor = __decorate([
    (0, common_1.Injectable)()
], TransformInterceptor);


/***/ }),

/***/ "./src/database/database.module.ts":
/*!*****************************************!*\
  !*** ./src/database/database.module.ts ***!
  \*****************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DatabaseModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
let DatabaseModule = class DatabaseModule {
};
exports.DatabaseModule = DatabaseModule;
exports.DatabaseModule = DatabaseModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                useFactory: (configService) => ({
                    type: 'postgres',
                    host: configService.get('DATABASE_HOST'),
                    port: +configService.get('DATABASE_PORT'),
                    username: configService.get('DATABASE_USERNAME'),
                    password: configService.get('DATABASE_PASSWORD'),
                    database: configService.get('DATABASE_NAME'),
                    entities: [__dirname + '/../**/*.entity{.ts,.js}'],
                    migrations: [__dirname + '/../../migrations/*{.ts,.js}'],
                    synchronize: configService.get('NODE_ENV') === 'development',
                    logging: configService.get('NODE_ENV') === 'development',
                }),
                inject: [config_1.ConfigService],
            }),
        ],
    })
], DatabaseModule);


/***/ }),

/***/ "./src/polls/dto/create-poll.dto.ts":
/*!******************************************!*\
  !*** ./src/polls/dto/create-poll.dto.ts ***!
  \******************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreatePollDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
class CreatePollDto {
}
exports.CreatePollDto = CreatePollDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Who is the best character?' }),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreatePollDto.prototype, "question", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: [
            { id: 'a', text: 'Eren Yeager' },
            { id: 'b', text: 'Mikasa Ackerman' },
            { id: 'c', text: 'Levi Ackerman' }
        ]
    }),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", typeof (_a = typeof Array !== "undefined" && Array) === "function" ? _a : Object)
], CreatePollDto.prototype, "options", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: { anonymous: true, multi_select: false },
        required: false
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", typeof (_b = typeof Record !== "undefined" && Record) === "function" ? _b : Object)
], CreatePollDto.prototype, "settings", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2025-12-31T23:59:59Z', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], CreatePollDto.prototype, "expiresAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, required: false }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreatePollDto.prototype, "showId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, required: false }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreatePollDto.prototype, "episodeId", void 0);


/***/ }),

/***/ "./src/polls/dto/vote-poll.dto.ts":
/*!****************************************!*\
  !*** ./src/polls/dto/vote-poll.dto.ts ***!
  \****************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.VotePollDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
class VotePollDto {
}
exports.VotePollDto = VotePollDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: ['a'], description: 'Array of option IDs' }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], VotePollDto.prototype, "optionIds", void 0);


/***/ }),

/***/ "./src/polls/entities/poll-vote.entity.ts":
/*!************************************************!*\
  !*** ./src/polls/entities/poll-vote.entity.ts ***!
  \************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PollVote = void 0;
const typeorm_1 = __webpack_require__(/*! typeorm */ "typeorm");
const poll_entity_1 = __webpack_require__(/*! ./poll.entity */ "./src/polls/entities/poll.entity.ts");
const entity_1 = __webpack_require__(/*! ../../users/entities/entity */ "./src/users/entities/entity.ts");
let PollVote = class PollVote {
};
exports.PollVote = PollVote;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], PollVote.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'poll_id' }),
    __metadata("design:type", Number)
], PollVote.prototype, "pollId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id' }),
    __metadata("design:type", Number)
], PollVote.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'option_ids', type: 'text', array: true }),
    __metadata("design:type", Array)
], PollVote.prototype, "optionIds", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], PollVote.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => poll_entity_1.Poll, (poll) => poll.votes, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'poll_id' }),
    __metadata("design:type", typeof (_b = typeof poll_entity_1.Poll !== "undefined" && poll_entity_1.Poll) === "function" ? _b : Object)
], PollVote.prototype, "poll", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => entity_1.User, (user) => user.pollVotes, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'user_id' }),
    __metadata("design:type", typeof (_c = typeof entity_1.User !== "undefined" && entity_1.User) === "function" ? _c : Object)
], PollVote.prototype, "user", void 0);
exports.PollVote = PollVote = __decorate([
    (0, typeorm_1.Entity)('poll_votes'),
    (0, typeorm_1.Unique)(['pollId', 'userId'])
], PollVote);


/***/ }),

/***/ "./src/polls/entities/poll.entity.ts":
/*!*******************************************!*\
  !*** ./src/polls/entities/poll.entity.ts ***!
  \*******************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f, _g, _h, _j;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Poll = void 0;
const typeorm_1 = __webpack_require__(/*! typeorm */ "typeorm");
const club_entity_1 = __webpack_require__(/*! ../../clubs/entities/club.entity */ "./src/clubs/entities/club.entity.ts");
const show_entity_1 = __webpack_require__(/*! ../../shows/entities/show.entity */ "./src/shows/entities/show.entity.ts");
const episode_entity_1 = __webpack_require__(/*! ../../shows/entities/episode.entity */ "./src/shows/entities/episode.entity.ts");
const entity_1 = __webpack_require__(/*! ../../users/entities/entity */ "./src/users/entities/entity.ts");
const poll_vote_entity_1 = __webpack_require__(/*! ./poll-vote.entity */ "./src/polls/entities/poll-vote.entity.ts");
let Poll = class Poll {
};
exports.Poll = Poll;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Poll.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'club_id' }),
    __metadata("design:type", Number)
], Poll.prototype, "clubId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'show_id', nullable: true }),
    __metadata("design:type", Number)
], Poll.prototype, "showId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'episode_id', nullable: true }),
    __metadata("design:type", Number)
], Poll.prototype, "episodeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], Poll.prototype, "question", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb' }),
    __metadata("design:type", typeof (_a = typeof Record !== "undefined" && Record) === "function" ? _a : Object)
], Poll.prototype, "options", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', default: {} }),
    __metadata("design:type", typeof (_b = typeof Record !== "undefined" && Record) === "function" ? _b : Object)
], Poll.prototype, "meta", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', default: {} }),
    __metadata("design:type", typeof (_c = typeof Record !== "undefined" && Record) === "function" ? _c : Object)
], Poll.prototype, "settings", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_by' }),
    __metadata("design:type", Number)
], Poll.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], Poll.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'expires_at', type: 'timestamptz', nullable: true }),
    __metadata("design:type", typeof (_e = typeof Date !== "undefined" && Date) === "function" ? _e : Object)
], Poll.prototype, "expiresAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => club_entity_1.Club, (club) => club.polls, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'club_id' }),
    __metadata("design:type", typeof (_f = typeof club_entity_1.Club !== "undefined" && club_entity_1.Club) === "function" ? _f : Object)
], Poll.prototype, "club", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => show_entity_1.Show),
    (0, typeorm_1.JoinColumn)({ name: 'show_id' }),
    __metadata("design:type", typeof (_g = typeof show_entity_1.Show !== "undefined" && show_entity_1.Show) === "function" ? _g : Object)
], Poll.prototype, "show", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => episode_entity_1.Episode),
    (0, typeorm_1.JoinColumn)({ name: 'episode_id' }),
    __metadata("design:type", typeof (_h = typeof episode_entity_1.Episode !== "undefined" && episode_entity_1.Episode) === "function" ? _h : Object)
], Poll.prototype, "episode", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => entity_1.User),
    (0, typeorm_1.JoinColumn)({ name: 'created_by' }),
    __metadata("design:type", typeof (_j = typeof entity_1.User !== "undefined" && entity_1.User) === "function" ? _j : Object)
], Poll.prototype, "creator", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => poll_vote_entity_1.PollVote, (vote) => vote.poll, { cascade: true }),
    __metadata("design:type", Array)
], Poll.prototype, "votes", void 0);
exports.Poll = Poll = __decorate([
    (0, typeorm_1.Entity)('polls')
], Poll);


/***/ }),

/***/ "./src/polls/polls.controller.ts":
/*!***************************************!*\
  !*** ./src/polls/polls.controller.ts ***!
  \***************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PollsController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const polls_service_1 = __webpack_require__(/*! ./polls.service */ "./src/polls/polls.service.ts");
const vote_poll_dto_1 = __webpack_require__(/*! ./dto/vote-poll.dto */ "./src/polls/dto/vote-poll.dto.ts");
const jwt_auth_guard_1 = __webpack_require__(/*! ../auth/guards/jwt-auth.guard */ "./src/auth/guards/jwt-auth.guard.ts");
let PollsController = class PollsController {
    constructor(pollsService) {
        this.pollsService = pollsService;
    }
    findOne(id) {
        return this.pollsService.findOne(+id);
    }
    vote(id, votePollDto, req) {
        return this.pollsService.vote(+id, req.user.id, votePollDto);
    }
    getResults(id) {
        return this.pollsService.getResults(+id);
    }
};
exports.PollsController = PollsController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get poll details and results' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Poll details with results' }),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PollsController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Vote on a poll' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Vote recorded successfully' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Post)(':id/vote'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_b = typeof vote_poll_dto_1.VotePollDto !== "undefined" && vote_poll_dto_1.VotePollDto) === "function" ? _b : Object, Object]),
    __metadata("design:returntype", void 0)
], PollsController.prototype, "vote", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get poll results' }),
    (0, common_1.Get)(':id/results'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PollsController.prototype, "getResults", null);
exports.PollsController = PollsController = __decorate([
    (0, swagger_1.ApiTags)('Polls'),
    (0, common_1.Controller)('polls'),
    __metadata("design:paramtypes", [typeof (_a = typeof polls_service_1.PollsService !== "undefined" && polls_service_1.PollsService) === "function" ? _a : Object])
], PollsController);


/***/ }),

/***/ "./src/polls/polls.module.ts":
/*!***********************************!*\
  !*** ./src/polls/polls.module.ts ***!
  \***********************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PollsModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const polls_service_1 = __webpack_require__(/*! ./polls.service */ "./src/polls/polls.service.ts");
const polls_controller_1 = __webpack_require__(/*! ./polls.controller */ "./src/polls/polls.controller.ts");
const poll_entity_1 = __webpack_require__(/*! ./entities/poll.entity */ "./src/polls/entities/poll.entity.ts");
const poll_vote_entity_1 = __webpack_require__(/*! ./entities/poll-vote.entity */ "./src/polls/entities/poll-vote.entity.ts");
let PollsModule = class PollsModule {
};
exports.PollsModule = PollsModule;
exports.PollsModule = PollsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([poll_entity_1.Poll, poll_vote_entity_1.PollVote])],
        controllers: [polls_controller_1.PollsController],
        providers: [polls_service_1.PollsService],
        exports: [polls_service_1.PollsService],
    })
], PollsModule);


/***/ }),

/***/ "./src/polls/polls.service.ts":
/*!************************************!*\
  !*** ./src/polls/polls.service.ts ***!
  \************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PollsService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const typeorm_2 = __webpack_require__(/*! typeorm */ "typeorm");
const poll_entity_1 = __webpack_require__(/*! ./entities/poll.entity */ "./src/polls/entities/poll.entity.ts");
const poll_vote_entity_1 = __webpack_require__(/*! ./entities/poll-vote.entity */ "./src/polls/entities/poll-vote.entity.ts");
let PollsService = class PollsService {
    constructor(pollRepository, pollVoteRepository) {
        this.pollRepository = pollRepository;
        this.pollVoteRepository = pollVoteRepository;
    }
    async findOne(id) {
        const poll = await this.pollRepository.findOne({
            where: { id },
            relations: ['club', 'show', 'episode', 'creator', 'votes'],
        });
        if (!poll) {
            throw new common_1.NotFoundException(`Poll with ID ${id} not found`);
        }
        return poll;
    }
    async vote(pollId, userId, votePollDto) {
        const poll = await this.findOne(pollId);
        if (poll.expiresAt && new Date() > poll.expiresAt) {
            throw new common_1.ConflictException('Poll has expired');
        }
        const existingVote = await this.pollVoteRepository.findOne({
            where: { pollId, userId },
        });
        if (existingVote) {
            throw new common_1.ConflictException('User has already voted on this poll');
        }
        const pollOptions = poll.options;
        const validOptionIds = pollOptions.map(option => option.id);
        const invalidOptions = votePollDto.optionIds.filter(optionId => !validOptionIds.includes(optionId));
        if (invalidOptions.length > 0) {
            throw new common_1.ConflictException('Invalid option IDs provided');
        }
        const settings = poll.settings;
        if (!settings?.multi_select && votePollDto.optionIds.length > 1) {
            throw new common_1.ConflictException('This poll does not allow multiple selections');
        }
        const vote = this.pollVoteRepository.create({
            pollId,
            userId,
            optionIds: votePollDto.optionIds,
        });
        await this.pollVoteRepository.save(vote);
        return { message: 'Vote recorded successfully' };
    }
    async getResults(pollId) {
        const poll = await this.findOne(pollId);
        const votes = await this.pollVoteRepository.find({
            where: { pollId },
        });
        const optionCounts = {};
        const pollOptions = poll.options;
        pollOptions.forEach(option => {
            optionCounts[option.id] = 0;
        });
        votes.forEach(vote => {
            vote.optionIds.forEach(optionId => {
                optionCounts[optionId]++;
            });
        });
        const results = pollOptions.map(option => ({
            id: option.id,
            text: option.text,
            votes: optionCounts[option.id],
        }));
        return {
            pollId: poll.id,
            question: poll.question,
            options: results,
            totalVotes: votes.length,
            expiresAt: poll.expiresAt,
        };
    }
};
exports.PollsService = PollsService;
exports.PollsService = PollsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(poll_entity_1.Poll)),
    __param(1, (0, typeorm_1.InjectRepository)(poll_vote_entity_1.PollVote)),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object, typeof (_b = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _b : Object])
], PollsService);


/***/ }),

/***/ "./src/reminders/dto/create-reminder.dto.ts":
/*!**************************************************!*\
  !*** ./src/reminders/dto/create-reminder.dto.ts ***!
  \**************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateReminderDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const reminder_entity_1 = __webpack_require__(/*! ../entities/reminder.entity */ "./src/reminders/entities/reminder.entity.ts");
class CreateReminderDto {
}
exports.CreateReminderDto = CreateReminderDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateReminderDto.prototype, "episodeId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2025-10-01T19:00:00Z' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateReminderDto.prototype, "remindAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'America/New_York', required: false }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateReminderDto.prototype, "timezone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: reminder_entity_1.ReminderMethod, example: reminder_entity_1.ReminderMethod.PUSH, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(reminder_entity_1.ReminderMethod),
    __metadata("design:type", typeof (_a = typeof reminder_entity_1.ReminderMethod !== "undefined" && reminder_entity_1.ReminderMethod) === "function" ? _a : Object)
], CreateReminderDto.prototype, "method", void 0);


/***/ }),

/***/ "./src/reminders/entities/reminder.entity.ts":
/*!***************************************************!*\
  !*** ./src/reminders/entities/reminder.entity.ts ***!
  \***************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Reminder = exports.ReminderMethod = void 0;
const typeorm_1 = __webpack_require__(/*! typeorm */ "typeorm");
const entity_1 = __webpack_require__(/*! ./src/users/entities/entity */ "./src/users/entities/entity.ts");
const episode_entity_1 = __webpack_require__(/*! ./src/shows/entities/episode.entity */ "./src/shows/entities/episode.entity.ts");
var ReminderMethod;
(function (ReminderMethod) {
    ReminderMethod["PUSH"] = "push";
    ReminderMethod["EMAIL"] = "email";
    ReminderMethod["CALENDAR"] = "calendar";
})(ReminderMethod || (exports.ReminderMethod = ReminderMethod = {}));
let Reminder = class Reminder {
};
exports.Reminder = Reminder;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Reminder.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id' }),
    __metadata("design:type", Number)
], Reminder.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'episode_id' }),
    __metadata("design:type", Number)
], Reminder.prototype, "episodeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'remind_at', type: 'timestamptz' }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], Reminder.prototype, "remindAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 50, nullable: true }),
    __metadata("design:type", String)
], Reminder.prototype, "timezone", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ReminderMethod,
        nullable: true,
    }),
    __metadata("design:type", String)
], Reminder.prototype, "method", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], Reminder.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'sent_at', type: 'timestamptz', nullable: true }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], Reminder.prototype, "sentAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => entity_1.User, (user) => user.reminders, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'user_id' }),
    __metadata("design:type", typeof (_d = typeof entity_1.User !== "undefined" && entity_1.User) === "function" ? _d : Object)
], Reminder.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => episode_entity_1.Episode, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'episode_id' }),
    __metadata("design:type", typeof (_e = typeof episode_entity_1.Episode !== "undefined" && episode_entity_1.Episode) === "function" ? _e : Object)
], Reminder.prototype, "episode", void 0);
exports.Reminder = Reminder = __decorate([
    (0, typeorm_1.Entity)('reminders')
], Reminder);


/***/ }),

/***/ "./src/reminders/reminders.controller.ts":
/*!***********************************************!*\
  !*** ./src/reminders/reminders.controller.ts ***!
  \***********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RemindersController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const reminders_service_1 = __webpack_require__(/*! ./src/reminders/reminders.service */ "./src/reminders/reminders.service.ts");
const create_reminder_dto_1 = __webpack_require__(/*! ./dto/create-reminder.dto */ "./src/reminders/dto/create-reminder.dto.ts");
const jwt_auth_guard_1 = __webpack_require__(/*! ../auth/guards/jwt-auth.guard */ "./src/auth/guards/jwt-auth.guard.ts");
let RemindersController = class RemindersController {
    constructor(remindersService) {
        this.remindersService = remindersService;
    }
    findMyReminders(req) {
        return this.remindersService.findUserReminders(req.user.id);
    }
    findOne(id, req) {
        return this.remindersService.findOne(+id, req.user.id);
    }
    create(createReminderDto, req) {
        return this.remindersService.create(req.user.id, createReminderDto);
    }
    update(id, updateReminderDto, req) {
        return this.remindersService.update(+id, req.user.id, updateReminderDto);
    }
    remove(id, req) {
        return this.remindersService.remove(+id, req.user.id);
    }
    getUpcoming(req) {
        return this.remindersService.getUpcomingReminders(req.user.id);
    }
};
exports.RemindersController = RemindersController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get current user reminders' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'User reminders list' }),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], RemindersController.prototype, "findMyReminders", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get reminder by ID' }),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], RemindersController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Create a reminder' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Reminder created successfully' }),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof create_reminder_dto_1.CreateReminderDto !== "undefined" && create_reminder_dto_1.CreateReminderDto) === "function" ? _b : Object, Object]),
    __metadata("design:returntype", void 0)
], RemindersController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Update reminder' }),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_c = typeof Partial !== "undefined" && Partial) === "function" ? _c : Object, Object]),
    __metadata("design:returntype", void 0)
], RemindersController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Delete reminder' }),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], RemindersController.prototype, "remove", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get upcoming reminders' }),
    (0, common_1.Get)('upcoming'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], RemindersController.prototype, "getUpcoming", null);
exports.RemindersController = RemindersController = __decorate([
    (0, swagger_1.ApiTags)('Reminders'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('reminders'),
    __metadata("design:paramtypes", [typeof (_a = typeof reminders_service_1.RemindersService !== "undefined" && reminders_service_1.RemindersService) === "function" ? _a : Object])
], RemindersController);


/***/ }),

/***/ "./src/reminders/reminders.module.ts":
/*!*******************************************!*\
  !*** ./src/reminders/reminders.module.ts ***!
  \*******************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RemindersModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const reminders_service_1 = __webpack_require__(/*! ./src/reminders/reminders.service */ "./src/reminders/reminders.service.ts");
const reminders_controller_1 = __webpack_require__(/*! ./src/reminders/reminders.controller */ "./src/reminders/reminders.controller.ts");
const reminder_entity_1 = __webpack_require__(/*! ./entities/reminder.entity */ "./src/reminders/entities/reminder.entity.ts");
let RemindersModule = class RemindersModule {
};
exports.RemindersModule = RemindersModule;
exports.RemindersModule = RemindersModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([reminder_entity_1.Reminder])],
        controllers: [reminders_controller_1.RemindersController],
        providers: [reminders_service_1.RemindersService],
        exports: [reminders_service_1.RemindersService],
    })
], RemindersModule);


/***/ }),

/***/ "./src/reminders/reminders.service.ts":
/*!********************************************!*\
  !*** ./src/reminders/reminders.service.ts ***!
  \********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RemindersService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const typeorm_2 = __webpack_require__(/*! typeorm */ "typeorm");
const reminder_entity_1 = __webpack_require__(/*! ./entities/reminder.entity */ "./src/reminders/entities/reminder.entity.ts");
let RemindersService = class RemindersService {
    constructor(reminderRepository) {
        this.reminderRepository = reminderRepository;
    }
    async findUserReminders(userId) {
        return this.reminderRepository.find({
            where: { userId },
            relations: ['episode', 'episode.show'],
            order: { remindAt: 'ASC' },
        });
    }
    async findOne(id, userId) {
        const reminder = await this.reminderRepository.findOne({
            where: { id, userId },
            relations: ['episode', 'episode.show'],
        });
        if (!reminder) {
            throw new common_1.NotFoundException(`Reminder with ID ${id} not found`);
        }
        return reminder;
    }
    async create(userId, createReminderDto) {
        const reminderTime = new Date(createReminderDto.remindAt);
        if (reminderTime <= new Date()) {
            throw new common_1.ForbiddenException('Reminder time must be in the future');
        }
        const reminder = this.reminderRepository.create({
            userId,
            ...createReminderDto,
        });
        const savedReminder = await this.reminderRepository.save(reminder);
        return savedReminder;
    }
    async update(id, userId, updateReminderDto) {
        const reminder = await this.findOne(id, userId);
        if (reminder.sentAt) {
            throw new common_1.ForbiddenException('Cannot update reminder that has already been sent');
        }
        Object.assign(reminder, updateReminderDto);
        return this.reminderRepository.save(reminder);
    }
    async remove(id, userId) {
        const reminder = await this.findOne(id, userId);
        await this.reminderRepository.remove(reminder);
        return { message: 'Reminder deleted successfully' };
    }
    async getUpcomingReminders(userId, limit = 10) {
        const now = new Date();
        const next24Hours = new Date(now.getTime() + 24 * 60 * 60 * 1000);
        return this.reminderRepository.find({
            where: {
                userId,
                remindAt: (0, typeorm_2.MoreThan)(now),
                sentAt: null,
            },
            relations: ['episode', 'episode.show'],
            order: { remindAt: 'ASC' },
            take: limit,
        });
    }
    async markAsSent(id) {
        const reminder = await this.reminderRepository.findOne({ where: { id } });
        if (reminder) {
            reminder.sentAt = new Date();
            await this.reminderRepository.save(reminder);
        }
    }
    async getPendingReminders() {
        const now = new Date();
        return this.reminderRepository.find({
            where: {
                remindAt: (0, typeorm_2.MoreThan)(now),
                sentAt: null,
            },
            relations: ['user', 'episode', 'episode.show'],
            order: { remindAt: 'ASC' },
        });
    }
};
exports.RemindersService = RemindersService;
exports.RemindersService = RemindersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(reminder_entity_1.Reminder)),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object])
], RemindersService);


/***/ }),

/***/ "./src/reviews/dto/create-review.dto.ts":
/*!**********************************************!*\
  !*** ./src/reviews/dto/create-review.dto.ts ***!
  \**********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateReviewDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const review_entity_1 = __webpack_require__(/*! ../entities/review.entity */ "./src/reviews/entities/review.entity.ts");
class CreateReviewDto {
}
exports.CreateReviewDto = CreateReviewDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateReviewDto.prototype, "showId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateReviewDto.prototype, "episodeId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 9, minimum: 1, maximum: 10, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10),
    __metadata("design:type", Number)
], CreateReviewDto.prototype, "rating", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Amazing anime with great character development!' }),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateReviewDto.prototype, "body", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: false, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateReviewDto.prototype, "spoiler", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: review_entity_1.ReviewVisibility,
        default: review_entity_1.ReviewVisibility.PUBLIC,
        required: false
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(review_entity_1.ReviewVisibility),
    __metadata("design:type", typeof (_a = typeof review_entity_1.ReviewVisibility !== "undefined" && review_entity_1.ReviewVisibility) === "function" ? _a : Object)
], CreateReviewDto.prototype, "visibility", void 0);


/***/ }),

/***/ "./src/reviews/entities/review.entity.ts":
/*!***********************************************!*\
  !*** ./src/reviews/entities/review.entity.ts ***!
  \***********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Review = exports.ReviewVisibility = void 0;
const typeorm_1 = __webpack_require__(/*! typeorm */ "typeorm");
const entity_1 = __webpack_require__(/*! ../../users/entities/entity */ "./src/users/entities/entity.ts");
const show_entity_1 = __webpack_require__(/*! ../../shows/entities/show.entity */ "./src/shows/entities/show.entity.ts");
const episode_entity_1 = __webpack_require__(/*! ../../shows/entities/episode.entity */ "./src/shows/entities/episode.entity.ts");
const comment_entity_1 = __webpack_require__(/*! ../../comments/entities/comment.entity */ "./src/comments/entities/comment.entity.ts");
var ReviewVisibility;
(function (ReviewVisibility) {
    ReviewVisibility["PUBLIC"] = "public";
    ReviewVisibility["PRIVATE"] = "private";
    ReviewVisibility["CLUB_ONLY"] = "club-only";
})(ReviewVisibility || (exports.ReviewVisibility = ReviewVisibility = {}));
let Review = class Review {
};
exports.Review = Review;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Review.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id' }),
    __metadata("design:type", Number)
], Review.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'show_id' }),
    __metadata("design:type", Number)
], Review.prototype, "showId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'episode_id', nullable: true }),
    __metadata("design:type", Number)
], Review.prototype, "episodeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true, type: 'int' }),
    __metadata("design:type", Number)
], Review.prototype, "rating", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Review.prototype, "body", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Review.prototype, "spoiler", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ReviewVisibility,
        default: ReviewVisibility.PUBLIC,
    }),
    __metadata("design:type", String)
], Review.prototype, "visibility", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], Review.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'edited_at' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], Review.prototype, "editedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => entity_1.User, (user) => user.reviews),
    (0, typeorm_1.JoinColumn)({ name: 'user_id' }),
    __metadata("design:type", typeof (_c = typeof entity_1.User !== "undefined" && entity_1.User) === "function" ? _c : Object)
], Review.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => show_entity_1.Show, (show) => show.reviews),
    (0, typeorm_1.JoinColumn)({ name: 'show_id' }),
    __metadata("design:type", typeof (_d = typeof show_entity_1.Show !== "undefined" && show_entity_1.Show) === "function" ? _d : Object)
], Review.prototype, "show", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => episode_entity_1.Episode),
    (0, typeorm_1.JoinColumn)({ name: 'episode_id' }),
    __metadata("design:type", typeof (_e = typeof episode_entity_1.Episode !== "undefined" && episode_entity_1.Episode) === "function" ? _e : Object)
], Review.prototype, "episode", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => comment_entity_1.Comment, (comment) => comment.review, { cascade: true }),
    __metadata("design:type", Array)
], Review.prototype, "comments", void 0);
exports.Review = Review = __decorate([
    (0, typeorm_1.Entity)('reviews')
], Review);


/***/ }),

/***/ "./src/reviews/reviews.controller.ts":
/*!*******************************************!*\
  !*** ./src/reviews/reviews.controller.ts ***!
  \*******************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ReviewsController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const reviews_service_1 = __webpack_require__(/*! ./reviews.service */ "./src/reviews/reviews.service.ts");
const create_review_dto_1 = __webpack_require__(/*! ./dto/create-review.dto */ "./src/reviews/dto/create-review.dto.ts");
const jwt_auth_guard_1 = __webpack_require__(/*! ../auth/guards/jwt-auth.guard */ "./src/auth/guards/jwt-auth.guard.ts");
let ReviewsController = class ReviewsController {
    constructor(reviewsService) {
        this.reviewsService = reviewsService;
    }
    findAll(showId) {
        if (showId) {
            return this.reviewsService.findByShow(+showId);
        }
        return this.reviewsService.findAll();
    }
    findOne(id) {
        return this.reviewsService.findOne(+id);
    }
    create(createReviewDto, req) {
        return this.reviewsService.create(req.user.id, createReviewDto);
    }
    update(id, updateReviewDto, req) {
        return this.reviewsService.update(+id, req.user.id, updateReviewDto);
    }
    remove(id, req) {
        return this.reviewsService.remove(+id, req.user.id);
    }
};
exports.ReviewsController = ReviewsController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get reviews for a show' }),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('showId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get review by ID' }),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Create a review' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof create_review_dto_1.CreateReviewDto !== "undefined" && create_review_dto_1.CreateReviewDto) === "function" ? _b : Object, Object]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Update review' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_c = typeof Partial !== "undefined" && Partial) === "function" ? _c : Object, Object]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Delete review' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "remove", null);
exports.ReviewsController = ReviewsController = __decorate([
    (0, swagger_1.ApiTags)('Reviews'),
    (0, common_1.Controller)('reviews'),
    __metadata("design:paramtypes", [typeof (_a = typeof reviews_service_1.ReviewsService !== "undefined" && reviews_service_1.ReviewsService) === "function" ? _a : Object])
], ReviewsController);


/***/ }),

/***/ "./src/reviews/reviews.module.ts":
/*!***************************************!*\
  !*** ./src/reviews/reviews.module.ts ***!
  \***************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ReviewsModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const reviews_service_1 = __webpack_require__(/*! ./reviews.service */ "./src/reviews/reviews.service.ts");
const reviews_controller_1 = __webpack_require__(/*! ./reviews.controller */ "./src/reviews/reviews.controller.ts");
const review_entity_1 = __webpack_require__(/*! ./entities/review.entity */ "./src/reviews/entities/review.entity.ts");
let ReviewsModule = class ReviewsModule {
};
exports.ReviewsModule = ReviewsModule;
exports.ReviewsModule = ReviewsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([review_entity_1.Review])],
        controllers: [reviews_controller_1.ReviewsController],
        providers: [reviews_service_1.ReviewsService],
        exports: [reviews_service_1.ReviewsService],
    })
], ReviewsModule);


/***/ }),

/***/ "./src/reviews/reviews.service.ts":
/*!****************************************!*\
  !*** ./src/reviews/reviews.service.ts ***!
  \****************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ReviewsService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const typeorm_2 = __webpack_require__(/*! typeorm */ "typeorm");
const review_entity_1 = __webpack_require__(/*! ./entities/review.entity */ "./src/reviews/entities/review.entity.ts");
let ReviewsService = class ReviewsService {
    constructor(reviewRepository) {
        this.reviewRepository = reviewRepository;
    }
    async findAll() {
        return this.reviewRepository.find({
            relations: ['user', 'show'],
            order: { createdAt: 'DESC' },
        });
    }
    async findByShow(showId) {
        return this.reviewRepository.find({
            where: { showId },
            relations: ['user', 'show', 'comments'],
            order: { createdAt: 'DESC' },
        });
    }
    async findOne(id) {
        const review = await this.reviewRepository.findOne({
            where: { id },
            relations: ['user', 'show', 'comments', 'comments.user'],
        });
        if (!review) {
            throw new common_1.NotFoundException(`Review with ID ${id} not found`);
        }
        return review;
    }
    async create(userId, createReviewDto) {
        const review = this.reviewRepository.create({
            userId,
            ...createReviewDto,
        });
        return this.reviewRepository.save(review);
    }
    async update(id, userId, updateReviewDto) {
        const review = await this.reviewRepository.findOne({ where: { id } });
        if (!review) {
            throw new common_1.NotFoundException(`Review with ID ${id} not found`);
        }
        if (review.userId !== userId) {
            throw new common_1.ForbiddenException('You can only update your own reviews');
        }
        Object.assign(review, updateReviewDto);
        return this.reviewRepository.save(review);
    }
    async remove(id, userId) {
        const review = await this.reviewRepository.findOne({ where: { id } });
        if (!review) {
            throw new common_1.NotFoundException(`Review with ID ${id} not found`);
        }
        if (review.userId !== userId) {
            throw new common_1.ForbiddenException('You can only delete your own reviews');
        }
        await this.reviewRepository.remove(review);
        return { message: 'Review deleted successfully' };
    }
};
exports.ReviewsService = ReviewsService;
exports.ReviewsService = ReviewsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(review_entity_1.Review)),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object])
], ReviewsService);


/***/ }),

/***/ "./src/shows/dto/create-show.dto.ts":
/*!******************************************!*\
  !*** ./src/shows/dto/create-show.dto.ts ***!
  \******************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateShowDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const show_entity_1 = __webpack_require__(/*! ../entities/show.entity */ "./src/shows/entities/show.entity.ts");
class CreateShowDto {
}
exports.CreateShowDto = CreateShowDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Attack on Titan' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateShowDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: show_entity_1.ShowType, example: show_entity_1.ShowType.ANIME }),
    (0, class_validator_1.IsEnum)(show_entity_1.ShowType),
    __metadata("design:type", typeof (_a = typeof show_entity_1.ShowType !== "undefined" && show_entity_1.ShowType) === "function" ? _a : Object)
], CreateShowDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateShowDto.prototype, "synopsis", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateShowDto.prototype, "posterUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateShowDto.prototype, "backdropUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 2013, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateShowDto.prototype, "releaseYear", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Japanese', required: false }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateShowDto.prototype, "language", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: show_entity_1.ShowStatus, default: show_entity_1.ShowStatus.FINISHED, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(show_entity_1.ShowStatus),
    __metadata("design:type", typeof (_b = typeof show_entity_1.ShowStatus !== "undefined" && show_entity_1.ShowStatus) === "function" ? _b : Object)
], CreateShowDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: [1, 2, 3], required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsNumber)({}, { each: true }),
    __metadata("design:type", Array)
], CreateShowDto.prototype, "tagIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateShowDto.prototype, "tmdbId", void 0);


/***/ }),

/***/ "./src/shows/entities/episode.entity.ts":
/*!**********************************************!*\
  !*** ./src/shows/entities/episode.entity.ts ***!
  \**********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Episode = void 0;
const typeorm_1 = __webpack_require__(/*! typeorm */ "typeorm");
const season_entity_1 = __webpack_require__(/*! ./season.entity */ "./src/shows/entities/season.entity.ts");
const show_entity_1 = __webpack_require__(/*! ./show.entity */ "./src/shows/entities/show.entity.ts");
let Episode = class Episode {
};
exports.Episode = Episode;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Episode.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'season_id' }),
    __metadata("design:type", Number)
], Episode.prototype, "seasonId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'show_id' }),
    __metadata("design:type", Number)
], Episode.prototype, "showId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'episode_number' }),
    __metadata("design:type", Number)
], Episode.prototype, "episodeNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Episode.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'air_date', type: 'timestamptz', nullable: true }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], Episode.prototype, "airDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], Episode.prototype, "runtime", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Episode.prototype, "overview", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], Episode.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => season_entity_1.Season, (season) => season.episodes, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'season_id' }),
    __metadata("design:type", typeof (_c = typeof season_entity_1.Season !== "undefined" && season_entity_1.Season) === "function" ? _c : Object)
], Episode.prototype, "season", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => show_entity_1.Show, (show) => show.episodes, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'show_id' }),
    __metadata("design:type", typeof (_d = typeof show_entity_1.Show !== "undefined" && show_entity_1.Show) === "function" ? _d : Object)
], Episode.prototype, "show", void 0);
exports.Episode = Episode = __decorate([
    (0, typeorm_1.Entity)('episodes'),
    (0, typeorm_1.Unique)(['seasonId', 'episodeNumber'])
], Episode);


/***/ }),

/***/ "./src/shows/entities/season.entity.ts":
/*!*********************************************!*\
  !*** ./src/shows/entities/season.entity.ts ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Season = void 0;
const typeorm_1 = __webpack_require__(/*! typeorm */ "typeorm");
const show_entity_1 = __webpack_require__(/*! ./show.entity */ "./src/shows/entities/show.entity.ts");
const episode_entity_1 = __webpack_require__(/*! ./episode.entity */ "./src/shows/entities/episode.entity.ts");
let Season = class Season {
};
exports.Season = Season;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Season.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'show_id' }),
    __metadata("design:type", Number)
], Season.prototype, "showId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'season_number' }),
    __metadata("design:type", Number)
], Season.prototype, "seasonNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Season.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], Season.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => show_entity_1.Show, (show) => show.seasons, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'show_id' }),
    __metadata("design:type", typeof (_b = typeof show_entity_1.Show !== "undefined" && show_entity_1.Show) === "function" ? _b : Object)
], Season.prototype, "show", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => episode_entity_1.Episode, (episode) => episode.season, { cascade: true }),
    __metadata("design:type", Array)
], Season.prototype, "episodes", void 0);
exports.Season = Season = __decorate([
    (0, typeorm_1.Entity)('seasons'),
    (0, typeorm_1.Unique)(['showId', 'seasonNumber'])
], Season);


/***/ }),

/***/ "./src/shows/entities/show.entity.ts":
/*!*******************************************!*\
  !*** ./src/shows/entities/show.entity.ts ***!
  \*******************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Show = exports.ShowStatus = exports.ShowType = void 0;
const typeorm_1 = __webpack_require__(/*! typeorm */ "typeorm");
const season_entity_1 = __webpack_require__(/*! ./season.entity */ "./src/shows/entities/season.entity.ts");
const episode_entity_1 = __webpack_require__(/*! ./episode.entity */ "./src/shows/entities/episode.entity.ts");
const tag_entity_1 = __webpack_require__(/*! ./tag.entity */ "./src/shows/entities/tag.entity.ts");
const watchlist_entity_1 = __webpack_require__(/*! ../../watchlist/entities/watchlist.entity */ "./src/watchlist/entities/watchlist.entity.ts");
const review_entity_1 = __webpack_require__(/*! ../../reviews/entities/review.entity */ "./src/reviews/entities/review.entity.ts");
var ShowType;
(function (ShowType) {
    ShowType["ANIME"] = "anime";
    ShowType["TV"] = "tv";
    ShowType["MOVIE"] = "movie";
})(ShowType || (exports.ShowType = ShowType = {}));
var ShowStatus;
(function (ShowStatus) {
    ShowStatus["ONGOING"] = "ongoing";
    ShowStatus["FINISHED"] = "finished";
})(ShowStatus || (exports.ShowStatus = ShowStatus = {}));
let Show = class Show {
};
exports.Show = Show;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Show.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'tmdb_id', unique: true, nullable: true }),
    __metadata("design:type", Number)
], Show.prototype, "tmdbId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], Show.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'alt_titles', type: 'jsonb', nullable: true }),
    __metadata("design:type", typeof (_a = typeof Record !== "undefined" && Record) === "function" ? _a : Object)
], Show.prototype, "altTitles", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ShowType,
    }),
    __metadata("design:type", String)
], Show.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'poster_url', nullable: true }),
    __metadata("design:type", String)
], Show.prototype, "posterUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'backdrop_url', nullable: true }),
    __metadata("design:type", String)
], Show.prototype, "backdropUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Show.prototype, "synopsis", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'release_year', nullable: true }),
    __metadata("design:type", Number)
], Show.prototype, "releaseYear", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 10, nullable: true }),
    __metadata("design:type", String)
], Show.prototype, "language", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ShowStatus,
        default: ShowStatus.FINISHED,
    }),
    __metadata("design:type", String)
], Show.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], Show.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], Show.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => season_entity_1.Season, (season) => season.show, { cascade: true }),
    __metadata("design:type", Array)
], Show.prototype, "seasons", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => episode_entity_1.Episode, (episode) => episode.show),
    __metadata("design:type", Array)
], Show.prototype, "episodes", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => tag_entity_1.Tag),
    (0, typeorm_1.JoinTable)({
        name: 'show_tags',
        joinColumn: { name: 'show_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'tag_id', referencedColumnName: 'id' },
    }),
    __metadata("design:type", Array)
], Show.prototype, "tags", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => watchlist_entity_1.Watchlist, (watchlist) => watchlist.show),
    __metadata("design:type", Array)
], Show.prototype, "watchlists", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => review_entity_1.Review, (review) => review.show),
    __metadata("design:type", Array)
], Show.prototype, "reviews", void 0);
exports.Show = Show = __decorate([
    (0, typeorm_1.Entity)('shows')
], Show);


/***/ }),

/***/ "./src/shows/entities/tag.entity.ts":
/*!******************************************!*\
  !*** ./src/shows/entities/tag.entity.ts ***!
  \******************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Tag = void 0;
const typeorm_1 = __webpack_require__(/*! typeorm */ "typeorm");
const show_entity_1 = __webpack_require__(/*! ./show.entity */ "./src/shows/entities/show.entity.ts");
let Tag = class Tag {
};
exports.Tag = Tag;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Tag.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true, length: 100 }),
    __metadata("design:type", String)
], Tag.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 50, nullable: true }),
    __metadata("design:type", String)
], Tag.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => show_entity_1.Show, (show) => show.tags),
    __metadata("design:type", Array)
], Tag.prototype, "shows", void 0);
exports.Tag = Tag = __decorate([
    (0, typeorm_1.Entity)('tags')
], Tag);


/***/ }),

/***/ "./src/shows/shows.controller.ts":
/*!***************************************!*\
  !*** ./src/shows/shows.controller.ts ***!
  \***************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ShowsController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const shows_service_1 = __webpack_require__(/*! ./shows.service */ "./src/shows/shows.service.ts");
const create_show_dto_1 = __webpack_require__(/*! ./dto/create-show.dto */ "./src/shows/dto/create-show.dto.ts");
const jwt_auth_guard_1 = __webpack_require__(/*! ../auth/guards/jwt-auth.guard */ "./src/auth/guards/jwt-auth.guard.ts");
const roles_guard_1 = __webpack_require__(/*! ../auth/guards/roles.guard */ "./src/auth/guards/roles.guard.ts");
const roles_decorator_1 = __webpack_require__(/*! ../common/decorators/roles.decorator */ "./src/common/decorators/roles.decorator.ts");
const entity_1 = __webpack_require__(/*! ../users/entities/entity */ "./src/users/entities/entity.ts");
let ShowsController = class ShowsController {
    constructor(showsService) {
        this.showsService = showsService;
    }
    findAll(page, limit, search, genre, language, year, type) {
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
    findOne(id) {
        return this.showsService.findOne(+id);
    }
    create(createShowDto) {
        return this.showsService.create(createShowDto);
    }
    update(id, updateShowDto) {
        return this.showsService.update(+id, updateShowDto);
    }
    remove(id) {
        return this.showsService.remove(+id);
    }
    getSeasons(id) {
        return this.showsService.getSeasons(+id);
    }
    getEpisodes(seasonId) {
        return this.showsService.getEpisodes(+seasonId);
    }
};
exports.ShowsController = ShowsController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get all shows with filtering and pagination' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'List of shows' }),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('q')),
    __param(3, (0, common_1.Query)('genre')),
    __param(4, (0, common_1.Query)('language')),
    __param(5, (0, common_1.Query)('year')),
    __param(6, (0, common_1.Query)('type')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String, String, String]),
    __metadata("design:returntype", void 0)
], ShowsController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get show by ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Show details' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Show not found' }),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ShowsController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Create a new show (Admin only)' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Show created successfully' }),
    (0, swagger_1.ApiResponse)({ status: 403, description: 'Forbidden - Admin access required' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(entity_1.UserRole.ADMIN),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof create_show_dto_1.CreateShowDto !== "undefined" && create_show_dto_1.CreateShowDto) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], ShowsController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Update show (Admin only)' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(entity_1.UserRole.ADMIN),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_c = typeof Partial !== "undefined" && Partial) === "function" ? _c : Object]),
    __metadata("design:returntype", void 0)
], ShowsController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Delete show (Admin only)' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(entity_1.UserRole.ADMIN),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ShowsController.prototype, "remove", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get seasons for a show' }),
    (0, common_1.Get)(':id/seasons'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ShowsController.prototype, "getSeasons", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get episodes for a season' }),
    (0, common_1.Get)('seasons/:seasonId/episodes'),
    __param(0, (0, common_1.Param)('seasonId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ShowsController.prototype, "getEpisodes", null);
exports.ShowsController = ShowsController = __decorate([
    (0, swagger_1.ApiTags)('Shows'),
    (0, common_1.Controller)('shows'),
    __metadata("design:paramtypes", [typeof (_a = typeof shows_service_1.ShowsService !== "undefined" && shows_service_1.ShowsService) === "function" ? _a : Object])
], ShowsController);


/***/ }),

/***/ "./src/shows/shows.module.ts":
/*!***********************************!*\
  !*** ./src/shows/shows.module.ts ***!
  \***********************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ShowsModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const shows_service_1 = __webpack_require__(/*! ./shows.service */ "./src/shows/shows.service.ts");
const shows_controller_1 = __webpack_require__(/*! ./shows.controller */ "./src/shows/shows.controller.ts");
const show_entity_1 = __webpack_require__(/*! ./entities/show.entity */ "./src/shows/entities/show.entity.ts");
const season_entity_1 = __webpack_require__(/*! ./entities/season.entity */ "./src/shows/entities/season.entity.ts");
const episode_entity_1 = __webpack_require__(/*! ./entities/episode.entity */ "./src/shows/entities/episode.entity.ts");
const tag_entity_1 = __webpack_require__(/*! ./entities/tag.entity */ "./src/shows/entities/tag.entity.ts");
let ShowsModule = class ShowsModule {
};
exports.ShowsModule = ShowsModule;
exports.ShowsModule = ShowsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([show_entity_1.Show, season_entity_1.Season, episode_entity_1.Episode, tag_entity_1.Tag])],
        controllers: [shows_controller_1.ShowsController],
        providers: [shows_service_1.ShowsService],
        exports: [shows_service_1.ShowsService],
    })
], ShowsModule);


/***/ }),

/***/ "./src/shows/shows.service.ts":
/*!************************************!*\
  !*** ./src/shows/shows.service.ts ***!
  \************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ShowsService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const typeorm_2 = __webpack_require__(/*! typeorm */ "typeorm");
const show_entity_1 = __webpack_require__(/*! ./entities/show.entity */ "./src/shows/entities/show.entity.ts");
const season_entity_1 = __webpack_require__(/*! ./entities/season.entity */ "./src/shows/entities/season.entity.ts");
const episode_entity_1 = __webpack_require__(/*! ./entities/episode.entity */ "./src/shows/entities/episode.entity.ts");
const tag_entity_1 = __webpack_require__(/*! ./entities/tag.entity */ "./src/shows/entities/tag.entity.ts");
let ShowsService = class ShowsService {
    constructor(showRepository, seasonRepository, episodeRepository, tagRepository) {
        this.showRepository = showRepository;
        this.seasonRepository = seasonRepository;
        this.episodeRepository = episodeRepository;
        this.tagRepository = tagRepository;
    }
    async findAll(options) {
        const { page, limit, search, genre, language, year, type } = options;
        const skip = (page - 1) * limit;
        const queryBuilder = this.showRepository.createQueryBuilder('show')
            .leftJoinAndSelect('show.tags', 'tags')
            .leftJoinAndSelect('show.seasons', 'seasons');
        if (search) {
            queryBuilder.andWhere('(show.title ILIKE :search OR show.synopsis ILIKE :search)', { search: `%${search}%` });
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
    async findOne(id) {
        const show = await this.showRepository.findOne({
            where: { id },
            relations: ['tags', 'seasons', 'seasons.episodes', 'reviews', 'reviews.user'],
        });
        if (!show) {
            throw new common_1.NotFoundException(`Show with ID ${id} not found`);
        }
        return show;
    }
    async create(createShowDto) {
        const { tagIds, ...showData } = createShowDto;
        const show = this.showRepository.create(showData);
        if (tagIds && tagIds.length > 0) {
            const tags = await this.tagRepository.findByIds(tagIds);
            show.tags = tags;
        }
        return this.showRepository.save(show);
    }
    async update(id, updateShowDto) {
        const show = await this.findOne(id);
        const { tagIds, ...showData } = updateShowDto;
        Object.assign(show, showData);
        if (tagIds) {
            const tags = await this.tagRepository.findByIds(tagIds);
            show.tags = tags;
        }
        return this.showRepository.save(show);
    }
    async remove(id) {
        const show = await this.findOne(id);
        await this.showRepository.remove(show);
        return { message: `Show with ID ${id} has been deleted` };
    }
    async getSeasons(showId) {
        const seasons = await this.seasonRepository.find({
            where: { showId },
            relations: ['episodes'],
            order: { seasonNumber: 'ASC' },
        });
        return seasons;
    }
    async getEpisodes(seasonId) {
        const episodes = await this.episodeRepository.find({
            where: { seasonId },
            order: { episodeNumber: 'ASC' },
        });
        return episodes;
    }
};
exports.ShowsService = ShowsService;
exports.ShowsService = ShowsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(show_entity_1.Show)),
    __param(1, (0, typeorm_1.InjectRepository)(season_entity_1.Season)),
    __param(2, (0, typeorm_1.InjectRepository)(episode_entity_1.Episode)),
    __param(3, (0, typeorm_1.InjectRepository)(tag_entity_1.Tag)),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object, typeof (_b = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _b : Object, typeof (_c = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _c : Object, typeof (_d = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _d : Object])
], ShowsService);


/***/ }),

/***/ "./src/users/entities/entity.ts":
/*!**************************************!*\
  !*** ./src/users/entities/entity.ts ***!
  \**************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.User = exports.UserRole = void 0;
const typeorm_1 = __webpack_require__(/*! typeorm */ "typeorm");
const class_transformer_1 = __webpack_require__(/*! class-transformer */ "class-transformer");
const watchlist_entity_1 = __webpack_require__(/*! ../../watchlist/entities/watchlist.entity */ "./src/watchlist/entities/watchlist.entity.ts");
const review_entity_1 = __webpack_require__(/*! ../../reviews/entities/review.entity */ "./src/reviews/entities/review.entity.ts");
const comment_entity_1 = __webpack_require__(/*! ../../comments/entities/comment.entity */ "./src/comments/entities/comment.entity.ts");
const club_member_entity_1 = __webpack_require__(/*! ../../clubs/entities/club-member.entity */ "./src/clubs/entities/club-member.entity.ts");
const poll_vote_entity_1 = __webpack_require__(/*! ../../polls/entities/poll-vote.entity */ "./src/polls/entities/poll-vote.entity.ts");
const reminder_entity_1 = __webpack_require__(/*! ../../reminders/entities/reminder.entity */ "./src/reminders/entities/reminder.entity.ts");
var UserRole;
(function (UserRole) {
    UserRole["USER"] = "user";
    UserRole["MODERATOR"] = "moderator";
    UserRole["ADMIN"] = "admin";
})(UserRole || (exports.UserRole = UserRole = {}));
let User = class User {
};
exports.User = User;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], User.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true, length: 50 }),
    __metadata("design:type", String)
], User.prototype, "username", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true, length: 255 }),
    __metadata("design:type", String)
], User.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'hashed_password', length: 255 }),
    (0, class_transformer_1.Exclude)(),
    __metadata("design:type", String)
], User.prototype, "hashedPassword", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'display_name', length: 100, nullable: true }),
    __metadata("design:type", String)
], User.prototype, "displayName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'avatar_url', nullable: true }),
    __metadata("design:type", String)
], User.prototype, "avatarUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: UserRole,
        default: UserRole.USER,
    }),
    __metadata("design:type", String)
], User.prototype, "role", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 50, default: 'UTC' }),
    __metadata("design:type", String)
], User.prototype, "timezone", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 10, default: 'auto' }),
    __metadata("design:type", String)
], User.prototype, "theme", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], User.prototype, "bio", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', default: {} }),
    __metadata("design:type", typeof (_a = typeof Record !== "undefined" && Record) === "function" ? _a : Object)
], User.prototype, "settings", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'is_active', default: true }),
    __metadata("design:type", Boolean)
], User.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], User.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'last_login', type: 'timestamptz', nullable: true }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], User.prototype, "lastLogin", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], User.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => watchlist_entity_1.Watchlist, (watchlist) => watchlist.user),
    __metadata("design:type", Array)
], User.prototype, "watchlists", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => review_entity_1.Review, (review) => review.user),
    __metadata("design:type", Array)
], User.prototype, "reviews", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => comment_entity_1.Comment, (comment) => comment.user),
    __metadata("design:type", Array)
], User.prototype, "comments", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => club_member_entity_1.ClubMember, (clubMember) => clubMember.user),
    __metadata("design:type", Array)
], User.prototype, "clubMemberships", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => poll_vote_entity_1.PollVote, (pollVote) => pollVote.user),
    __metadata("design:type", Array)
], User.prototype, "pollVotes", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => reminder_entity_1.Reminder, (reminder) => reminder.user),
    __metadata("design:type", Array)
], User.prototype, "reminders", void 0);
exports.User = User = __decorate([
    (0, typeorm_1.Entity)('users')
], User);


/***/ }),

/***/ "./src/users/users.controller.ts":
/*!***************************************!*\
  !*** ./src/users/users.controller.ts ***!
  \***************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UsersController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const users_service_1 = __webpack_require__(/*! ./src/users/users.service */ "./src/users/users.service.ts");
const jwt_auth_guard_1 = __webpack_require__(/*! ../auth/guards/jwt-auth.guard */ "./src/auth/guards/jwt-auth.guard.ts");
const roles_guard_1 = __webpack_require__(/*! ../auth/guards/roles.guard */ "./src/auth/guards/roles.guard.ts");
const roles_decorator_1 = __webpack_require__(/*! ../common/decorators/roles.decorator */ "./src/common/decorators/roles.decorator.ts");
const entity_1 = __webpack_require__(/*! ./src/users/entities/entity */ "./src/users/entities/entity.ts");
let UsersController = class UsersController {
    constructor(usersService) {
        this.usersService = usersService;
    }
    findAll() {
        return this.usersService.findAll();
    }
    findOne(id) {
        return this.usersService.findOne(+id);
    }
    update(id, updateUserDto) {
        return this.usersService.update(+id, updateUserDto);
    }
    remove(id) {
        return this.usersService.remove(+id);
    }
};
exports.UsersController = UsersController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get all users (Admin only)' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(entity_1.UserRole.ADMIN),
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get user by ID' }),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Update user (Admin only)' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(entity_1.UserRole.ADMIN),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_b = typeof Partial !== "undefined" && Partial) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Delete user (Admin only)' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(entity_1.UserRole.ADMIN),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "remove", null);
exports.UsersController = UsersController = __decorate([
    (0, swagger_1.ApiTags)('Users'),
    (0, common_1.Controller)('users'),
    __metadata("design:paramtypes", [typeof (_a = typeof users_service_1.UsersService !== "undefined" && users_service_1.UsersService) === "function" ? _a : Object])
], UsersController);


/***/ }),

/***/ "./src/users/users.module.ts":
/*!***********************************!*\
  !*** ./src/users/users.module.ts ***!
  \***********************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UsersModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const users_service_1 = __webpack_require__(/*! ./src/users/users.service */ "./src/users/users.service.ts");
const users_controller_1 = __webpack_require__(/*! ./src/users/users.controller */ "./src/users/users.controller.ts");
const entity_1 = __webpack_require__(/*! ./src/users/entities/entity */ "./src/users/entities/entity.ts");
let UsersModule = class UsersModule {
};
exports.UsersModule = UsersModule;
exports.UsersModule = UsersModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([entity_1.User])],
        controllers: [users_controller_1.UsersController],
        providers: [users_service_1.UsersService],
        exports: [users_service_1.UsersService],
    })
], UsersModule);


/***/ }),

/***/ "./src/users/users.service.ts":
/*!************************************!*\
  !*** ./src/users/users.service.ts ***!
  \************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UsersService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const typeorm_2 = __webpack_require__(/*! typeorm */ "typeorm");
const entity_1 = __webpack_require__(/*! ./src/users/entities/entity */ "./src/users/entities/entity.ts");
let UsersService = class UsersService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async findAll() {
        return this.userRepository.find({
            select: ['id', 'username', 'email', 'displayName', 'role', 'createdAt'],
        });
    }
    async findOne(id) {
        const user = await this.userRepository.findOne({
            where: { id },
            select: ['id', 'username', 'email', 'displayName', 'role', 'avatarUrl', 'bio', 'createdAt'],
            relations: ['watchlists', 'reviews', 'clubMemberships'],
        });
        if (!user) {
            throw new common_1.NotFoundException(`User with ID ${id} not found`);
        }
        return user;
    }
    async update(id, updateUserDto) {
        const user = await this.findOne(id);
        Object.assign(user, updateUserDto);
        return this.userRepository.save(user);
    }
    async remove(id) {
        const user = await this.findOne(id);
        await this.userRepository.remove(user);
        return { message: `User with ID ${id} has been deleted` };
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entity_1.User)),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object])
], UsersService);


/***/ }),

/***/ "./src/watchlist/dto/create-watchlist.dto.ts":
/*!***************************************************!*\
  !*** ./src/watchlist/dto/create-watchlist.dto.ts ***!
  \***************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateWatchlistDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const watchlist_entity_1 = __webpack_require__(/*! ../entities/watchlist.entity */ "./src/watchlist/entities/watchlist.entity.ts");
class CreateWatchlistDto {
}
exports.CreateWatchlistDto = CreateWatchlistDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateWatchlistDto.prototype, "showId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: watchlist_entity_1.WatchStatus, example: watchlist_entity_1.WatchStatus.WATCHING }),
    (0, class_validator_1.IsEnum)(watchlist_entity_1.WatchStatus),
    __metadata("design:type", typeof (_a = typeof watchlist_entity_1.WatchStatus !== "undefined" && watchlist_entity_1.WatchStatus) === "function" ? _a : Object)
], CreateWatchlistDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 5, required: false, minimum: 1, maximum: 10 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateWatchlistDto.prototype, "score", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: { episodes_watched: 12, last_watched_episode_id: 345 },
        required: false
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", typeof (_b = typeof Record !== "undefined" && Record) === "function" ? _b : Object)
], CreateWatchlistDto.prototype, "progress", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: watchlist_entity_1.WatchlistPrivacy,
        default: watchlist_entity_1.WatchlistPrivacy.PRIVATE,
        required: false
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(watchlist_entity_1.WatchlistPrivacy),
    __metadata("design:type", typeof (_c = typeof watchlist_entity_1.WatchlistPrivacy !== "undefined" && watchlist_entity_1.WatchlistPrivacy) === "function" ? _c : Object)
], CreateWatchlistDto.prototype, "privacy", void 0);


/***/ }),

/***/ "./src/watchlist/entities/watchlist.entity.ts":
/*!****************************************************!*\
  !*** ./src/watchlist/entities/watchlist.entity.ts ***!
  \****************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Watchlist = exports.WatchlistPrivacy = exports.WatchStatus = void 0;
const typeorm_1 = __webpack_require__(/*! typeorm */ "typeorm");
const entity_1 = __webpack_require__(/*! ../../users/entities/entity */ "./src/users/entities/entity.ts");
const show_entity_1 = __webpack_require__(/*! ../../shows/entities/show.entity */ "./src/shows/entities/show.entity.ts");
var WatchStatus;
(function (WatchStatus) {
    WatchStatus["ALL"] = "All";
    WatchStatus["WATCHING"] = "Watching";
    WatchStatus["COMPLETED"] = "Completed";
    WatchStatus["ON_HOLD"] = "On Hold";
    WatchStatus["DROPPED"] = "Dropped";
    WatchStatus["PLAN_TO_WATCH"] = "Plan to Watch";
})(WatchStatus || (exports.WatchStatus = WatchStatus = {}));
var WatchlistPrivacy;
(function (WatchlistPrivacy) {
    WatchlistPrivacy["PRIVATE"] = "private";
    WatchlistPrivacy["FRIENDS"] = "friends";
    WatchlistPrivacy["PUBLIC"] = "public";
    WatchlistPrivacy["CLUB"] = "club";
})(WatchlistPrivacy || (exports.WatchlistPrivacy = WatchlistPrivacy = {}));
let Watchlist = class Watchlist {
};
exports.Watchlist = Watchlist;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Watchlist.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id' }),
    __metadata("design:type", Number)
], Watchlist.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'show_id' }),
    __metadata("design:type", Number)
], Watchlist.prototype, "showId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: WatchStatus,
    }),
    __metadata("design:type", String)
], Watchlist.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true, type: 'int' }),
    __metadata("design:type", Number)
], Watchlist.prototype, "score", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'jsonb',
        default: { episodes_watched: 0 },
    }),
    __metadata("design:type", typeof (_a = typeof Record !== "undefined" && Record) === "function" ? _a : Object)
], Watchlist.prototype, "progress", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: WatchlistPrivacy,
        default: WatchlistPrivacy.PRIVATE,
    }),
    __metadata("design:type", String)
], Watchlist.prototype, "privacy", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], Watchlist.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], Watchlist.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => entity_1.User, (user) => user.watchlists, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'user_id' }),
    __metadata("design:type", typeof (_d = typeof entity_1.User !== "undefined" && entity_1.User) === "function" ? _d : Object)
], Watchlist.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => show_entity_1.Show, (show) => show.watchlists, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'show_id' }),
    __metadata("design:type", typeof (_e = typeof show_entity_1.Show !== "undefined" && show_entity_1.Show) === "function" ? _e : Object)
], Watchlist.prototype, "show", void 0);
exports.Watchlist = Watchlist = __decorate([
    (0, typeorm_1.Entity)('user_watchlist'),
    (0, typeorm_1.Unique)(['userId', 'showId'])
], Watchlist);


/***/ }),

/***/ "./src/watchlist/watchlist.controller.ts":
/*!***********************************************!*\
  !*** ./src/watchlist/watchlist.controller.ts ***!
  \***********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.WatchlistController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const watchlist_service_1 = __webpack_require__(/*! ./watchlist.service */ "./src/watchlist/watchlist.service.ts");
const create_watchlist_dto_1 = __webpack_require__(/*! ./dto/create-watchlist.dto */ "./src/watchlist/dto/create-watchlist.dto.ts");
const jwt_auth_guard_1 = __webpack_require__(/*! ../auth/guards/jwt-auth.guard */ "./src/auth/guards/jwt-auth.guard.ts");
let WatchlistController = class WatchlistController {
    constructor(watchlistService) {
        this.watchlistService = watchlistService;
    }
    findMyWatchlist(req) {
        return this.watchlistService.findUserWatchlist(req.user.id);
    }
    findUserWatchlist(userId) {
        return this.watchlistService.findUserWatchlist(+userId);
    }
    addToWatchlist(createWatchlistDto, req) {
        return this.watchlistService.addToWatchlist(req.user.id, createWatchlistDto);
    }
    update(id, updateWatchlistDto, req) {
        return this.watchlistService.update(+id, req.user.id, updateWatchlistDto);
    }
    remove(id, req) {
        return this.watchlistService.remove(+id, req.user.id);
    }
};
exports.WatchlistController = WatchlistController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get current user watchlist' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'User watchlist items' }),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WatchlistController.prototype, "findMyWatchlist", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get user watchlist by ID' }),
    (0, common_1.Get)('user/:userId'),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WatchlistController.prototype, "findUserWatchlist", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Add show to watchlist' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Show added to watchlist' }),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof create_watchlist_dto_1.CreateWatchlistDto !== "undefined" && create_watchlist_dto_1.CreateWatchlistDto) === "function" ? _b : Object, Object]),
    __metadata("design:returntype", void 0)
], WatchlistController.prototype, "addToWatchlist", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Update watchlist item' }),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_c = typeof Partial !== "undefined" && Partial) === "function" ? _c : Object, Object]),
    __metadata("design:returntype", void 0)
], WatchlistController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Remove show from watchlist' }),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], WatchlistController.prototype, "remove", null);
exports.WatchlistController = WatchlistController = __decorate([
    (0, swagger_1.ApiTags)('Watchlist'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('watchlist'),
    __metadata("design:paramtypes", [typeof (_a = typeof watchlist_service_1.WatchlistService !== "undefined" && watchlist_service_1.WatchlistService) === "function" ? _a : Object])
], WatchlistController);


/***/ }),

/***/ "./src/watchlist/watchlist.module.ts":
/*!*******************************************!*\
  !*** ./src/watchlist/watchlist.module.ts ***!
  \*******************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.WatchlistModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const watchlist_service_1 = __webpack_require__(/*! ./watchlist.service */ "./src/watchlist/watchlist.service.ts");
const watchlist_controller_1 = __webpack_require__(/*! ./watchlist.controller */ "./src/watchlist/watchlist.controller.ts");
const watchlist_entity_1 = __webpack_require__(/*! ./entities/watchlist.entity */ "./src/watchlist/entities/watchlist.entity.ts");
let WatchlistModule = class WatchlistModule {
};
exports.WatchlistModule = WatchlistModule;
exports.WatchlistModule = WatchlistModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([watchlist_entity_1.Watchlist])],
        controllers: [watchlist_controller_1.WatchlistController],
        providers: [watchlist_service_1.WatchlistService],
        exports: [watchlist_service_1.WatchlistService],
    })
], WatchlistModule);


/***/ }),

/***/ "./src/watchlist/watchlist.service.ts":
/*!********************************************!*\
  !*** ./src/watchlist/watchlist.service.ts ***!
  \********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.WatchlistService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const typeorm_2 = __webpack_require__(/*! typeorm */ "typeorm");
const watchlist_entity_1 = __webpack_require__(/*! ./entities/watchlist.entity */ "./src/watchlist/entities/watchlist.entity.ts");
let WatchlistService = class WatchlistService {
    constructor(watchlistRepository) {
        this.watchlistRepository = watchlistRepository;
    }
    async findUserWatchlist(userId) {
        const watchlist = await this.watchlistRepository.find({
            where: { userId },
            relations: ['show', 'show.tags'],
            order: { updatedAt: 'DESC' },
        });
        return watchlist;
    }
    async addToWatchlist(userId, createWatchlistDto) {
        const existing = await this.watchlistRepository.findOne({
            where: { userId, showId: createWatchlistDto.showId },
        });
        if (existing) {
            Object.assign(existing, createWatchlistDto);
            return this.watchlistRepository.save(existing);
        }
        const watchlistItem = this.watchlistRepository.create({
            userId,
            ...createWatchlistDto,
        });
        return this.watchlistRepository.save(watchlistItem);
    }
    async update(id, userId, updateWatchlistDto) {
        const watchlistItem = await this.watchlistRepository.findOne({
            where: { id, userId },
        });
        if (!watchlistItem) {
            throw new common_1.NotFoundException('Watchlist item not found');
        }
        Object.assign(watchlistItem, updateWatchlistDto);
        return this.watchlistRepository.save(watchlistItem);
    }
    async remove(id, userId) {
        const watchlistItem = await this.watchlistRepository.findOne({
            where: { id, userId },
        });
        if (!watchlistItem) {
            throw new common_1.NotFoundException('Watchlist item not found');
        }
        await this.watchlistRepository.remove(watchlistItem);
        return { message: 'Watchlist item removed successfully' };
    }
};
exports.WatchlistService = WatchlistService;
exports.WatchlistService = WatchlistService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(watchlist_entity_1.Watchlist)),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object])
], WatchlistService);


/***/ }),

/***/ "@nestjs/common":
/*!*********************************!*\
  !*** external "@nestjs/common" ***!
  \*********************************/
/***/ ((module) => {

module.exports = require("@nestjs/common");

/***/ }),

/***/ "@nestjs/config":
/*!*********************************!*\
  !*** external "@nestjs/config" ***!
  \*********************************/
/***/ ((module) => {

module.exports = require("@nestjs/config");

/***/ }),

/***/ "@nestjs/core":
/*!*******************************!*\
  !*** external "@nestjs/core" ***!
  \*******************************/
/***/ ((module) => {

module.exports = require("@nestjs/core");

/***/ }),

/***/ "@nestjs/jwt":
/*!******************************!*\
  !*** external "@nestjs/jwt" ***!
  \******************************/
/***/ ((module) => {

module.exports = require("@nestjs/jwt");

/***/ }),

/***/ "@nestjs/passport":
/*!***********************************!*\
  !*** external "@nestjs/passport" ***!
  \***********************************/
/***/ ((module) => {

module.exports = require("@nestjs/passport");

/***/ }),

/***/ "@nestjs/schedule":
/*!***********************************!*\
  !*** external "@nestjs/schedule" ***!
  \***********************************/
/***/ ((module) => {

module.exports = require("@nestjs/schedule");

/***/ }),

/***/ "@nestjs/swagger":
/*!**********************************!*\
  !*** external "@nestjs/swagger" ***!
  \**********************************/
/***/ ((module) => {

module.exports = require("@nestjs/swagger");

/***/ }),

/***/ "@nestjs/typeorm":
/*!**********************************!*\
  !*** external "@nestjs/typeorm" ***!
  \**********************************/
/***/ ((module) => {

module.exports = require("@nestjs/typeorm");

/***/ }),

/***/ "bcryptjs":
/*!***************************!*\
  !*** external "bcryptjs" ***!
  \***************************/
/***/ ((module) => {

module.exports = require("bcryptjs");

/***/ }),

/***/ "class-transformer":
/*!************************************!*\
  !*** external "class-transformer" ***!
  \************************************/
/***/ ((module) => {

module.exports = require("class-transformer");

/***/ }),

/***/ "class-validator":
/*!**********************************!*\
  !*** external "class-validator" ***!
  \**********************************/
/***/ ((module) => {

module.exports = require("class-validator");

/***/ }),

/***/ "passport-jwt":
/*!*******************************!*\
  !*** external "passport-jwt" ***!
  \*******************************/
/***/ ((module) => {

module.exports = require("passport-jwt");

/***/ }),

/***/ "passport-local":
/*!*********************************!*\
  !*** external "passport-local" ***!
  \*********************************/
/***/ ((module) => {

module.exports = require("passport-local");

/***/ }),

/***/ "rxjs/operators":
/*!*********************************!*\
  !*** external "rxjs/operators" ***!
  \*********************************/
/***/ ((module) => {

module.exports = require("rxjs/operators");

/***/ }),

/***/ "typeorm":
/*!**************************!*\
  !*** external "typeorm" ***!
  \**************************/
/***/ ((module) => {

module.exports = require("typeorm");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
var exports = __webpack_exports__;
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/

Object.defineProperty(exports, "__esModule", ({ value: true }));
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const app_module_1 = __webpack_require__(/*! ./app.module */ "./src/app.module.ts");
const transform_interceptor_1 = __webpack_require__(/*! ./common/interceptors/transform.interceptor */ "./src/common/interceptors/transform.interceptor.ts");
const http_exception_filter_1 = __webpack_require__(/*! ./common/filters/http-exception.filter */ "./src/common/filters/http-exception.filter.ts");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors({
        origin: ['http://localhost:3001', 'http://localhost:3000'],
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
        credentials: true,
    });
    app.setGlobalPrefix('api/v1');
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
        transformOptions: {
            enableImplicitConversion: true,
        },
    }));
    app.useGlobalInterceptors(new transform_interceptor_1.TransformInterceptor());
    app.useGlobalFilters(new http_exception_filter_1.HttpExceptionFilter());
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Anime Tracker API')
        .setDescription('API for Anime & TV Series Tracker application')
        .setVersion('1.0')
        .addBearerAuth()
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api/docs', app, document);
    const port = process.env.PORT || 3000;
    await app.listen(port);
    console.log(`🚀 Application is running on: http://localhost:${port}`);
    console.log(`📚 API Documentation: http://localhost:${port}/api/docs`);
}
bootstrap();

})();

/******/ })()
;