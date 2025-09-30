import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { CommentsService } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/comments/comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Comments')
@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @ApiOperation({ summary: 'Get comments for a review' })
  @Get()
  findAll(@Query('reviewId') reviewId?: string, @Query('showId') showId?: string) {
    if (reviewId) {
      return this.commentsService.findByReview(+reviewId);
    }
    if (showId) {
      return this.commentsService.findByShow(+showId);
    }
    return this.commentsService.findAll();
  }

  @ApiOperation({ summary: 'Get comment by ID' })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.commentsService.findOne(+id);
  }

  @ApiOperation({ summary: 'Create a comment' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createCommentDto: CreateCommentDto, @Request() req) {
    return this.commentsService.create(req.user.id, createCommentDto);
  }

  @ApiOperation({ summary: 'Update comment' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateCommentDto: Partial<CreateCommentDto>,
    @Request() req,
  ) {
    return this.commentsService.update(+id, req.user.id, updateCommentDto);
  }

  @ApiOperation({ summary: 'Delete comment' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string, @Request() req) {
    return this.commentsService.remove(+id, req.user.id);
  }

  @ApiOperation({ summary: 'Get replies to a comment' })
  @Get(':id/replies')
  getReplies(@Param('id') id: string) {
    return this.commentsService.getReplies(+id);
  }
}
