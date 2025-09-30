import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AdminService } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/admin/admin.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../users/entities/entity';
import { BanUserDto } from './dto/ban-user.dto';
import { ChangeRoleDto } from './dto/change-role.dto';
import { ModerateContentDto } from './dto/moderate-content.dto';
import { ApproveShowDto } from './dto/approve-show.dto';
import { SystemLogFilterDto } from './dto/system-log-filter.dto';

@ApiTags('Admin')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  // Dashboard Stats
  @ApiOperation({ summary: 'Get admin dashboard statistics' })
  @ApiResponse({ status: 200, description: 'Dashboard statistics' })
  @Get('dashboard')
  getDashboardStats() {
    return this.adminService.getDashboardStats();
  }

  // User Management
  @ApiOperation({ summary: 'Get all users with pagination and search' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'search', required: false, type: String })
  @Get('users')
  getAllUsers(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '20',
    @Query('search') search?: string,
  ) {
    return this.adminService.getAllUsers(+page, +limit, search);
  }

  @ApiOperation({ summary: 'Ban or unban a user' })
  @ApiResponse({ status: 200, description: 'User ban status updated' })
  @Patch('users/:id/ban')
  banUser(@Param('id', ParseIntPipe) id: number, @Body() banUserDto: BanUserDto) {
    return this.adminService.toggleUserBan(id, banUserDto.banned, banUserDto.reason);
  }

  @ApiOperation({ summary: 'Change user role' })
  @ApiResponse({ status: 200, description: 'User role updated' })
  @Patch('users/:id/role')
  changeUserRole(@Param('id', ParseIntPipe) id: number, @Body() changeRoleDto: ChangeRoleDto) {
    return this.adminService.changeUserRole(id, changeRoleDto.role, changeRoleDto.reason);
  }

  @ApiOperation({ summary: 'Get user details for admin' })
  @Get('users/:id')
  getUserDetails(@Param('id', ParseIntPipe) id: number) {
    return this.adminService.getUserDetails(id);
  }

  // Content Moderation
  @ApiOperation({ summary: 'Get moderation queue' })
  @ApiQuery({ name: 'type', required: false, enum: ['review', 'comment', 'show', 'club'] })
  @ApiQuery({ name: 'status', required: false, enum: ['pending', 'approved', 'rejected'] })
  @Get('moderation/queue')
  getModerationQueue(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '20',
  ) {
    return this.adminService.getModerationQueue(type, status, +page, +limit);
  }

  @ApiOperation({ summary: 'Moderate content' })
  @ApiResponse({ status: 200, description: 'Content moderated successfully' })
  @Patch('moderation/:type/:id')
  moderateContent(
    @Param('type') type: string,
    @Param('id', ParseIntPipe) id: number,
    @Body() moderateContentDto: ModerateContentDto,
  ) {
    return this.adminService.moderateContent(
      type,
      id,
      moderateContentDto.action,
      moderateContentDto.reason,
    );
  }

  // Show Management
  @ApiOperation({ summary: 'Get shows pending approval' })
  @Get('shows/pending')
  getPendingShows() {
    return this.adminService.getPendingShows();
  }

  @ApiOperation({ summary: 'Approve or reject a show' })
  @Patch('shows/:id/approve')
  approveShow(@Param('id', ParseIntPipe) id: number, @Body() approveShowDto: ApproveShowDto) {
    return this.adminService.approveShow(id, approveShowDto.approved, approveShowDto.notes);
  }

  // Club Management
  @ApiOperation({ summary: 'Get all clubs for admin oversight' })
  @Get('clubs')
  getAllClubs(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '20',
  ) {
    return this.adminService.getAllClubs(+page, +limit);
  }

  @ApiOperation({ summary: 'Delete a club' })
  @Delete('clubs/:id')
  deleteClub(@Param('id', ParseIntPipe) id: number) {
    return this.adminService.deleteClub(id);
  }

  // Admin Actions History
  @ApiOperation({ summary: 'Get admin actions history' })
  @Get('actions')
  getAdminActions(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '50',
    @Query('adminId') adminId?: string,
  ) {
    const adminUserId = adminId ? +adminId : undefined;
    return this.adminService.getAdminActions(+page, +limit, adminUserId);
  }

  // System Logs
  @ApiOperation({ summary: 'Get system logs' })
  @Get('logs')
  getSystemLogs(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '50',
    @Query() filters: SystemLogFilterDto,
  ) {
    return this.adminService.getSystemLogs(+page, +limit, filters);
  }

  // Reports & Analytics
  @ApiOperation({ summary: 'Get user activity report' })
  @Get('reports/user-activity')
  getUserActivityReport(
    @Query('days') days: string = '30',
  ) {
    return this.adminService.getUserActivityReport(+days);
  }

  @ApiOperation({ summary: 'Get content statistics' })
  @Get('reports/content-stats')
  getContentStatistics() {
    return this.adminService.getContentStatistics();
  }
}
