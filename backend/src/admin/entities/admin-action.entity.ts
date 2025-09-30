import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '/Users/aritraghoshal/Developer/anime-movie-tracker/backend/src/users/entities/entity';

export enum AdminActionType {
  USER_BAN = 'user_ban',
  USER_UNBAN = 'user_unban',
  ROLE_CHANGE = 'role_change',
  CONTENT_MODERATE = 'content_moderate',
  SHOW_APPROVE = 'show_approve',
  SHOW_REJECT = 'show_reject',
  CLUB_DELETE = 'club_delete',
}

@Entity('admin_actions')
export class AdminAction {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'admin_user_id' })
  adminUserId: number;

  @Column({ name: 'target_user_id', nullable: true })
  targetUserId: number;

  @Column({ name: 'target_entity_type', nullable: true })
  targetEntityType: string; // 'show', 'review', 'comment', 'club'

  @Column({ name: 'target_entity_id', nullable: true })
  targetEntityId: number;

  @Column({
    type: 'enum',
    enum: AdminActionType,
  })
  action: AdminActionType;

  @Column({ type: 'text', nullable: true })
  reason: string;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  // Relations
  @ManyToOne(() => User)
  @JoinColumn({ name: 'admin_user_id' })
  adminUser: User;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'target_user_id' })
  targetUser: User;
}
