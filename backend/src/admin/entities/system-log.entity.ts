import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from 'typeorm';

export enum SystemLogLevel {
  DEBUG = 'debug',
  INFO = 'info',
  WARN = 'warn',
  ERROR = 'error',
  FATAL = 'fatal',
}

@Entity('system_logs')
export class SystemLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'enum',
    enum: SystemLogLevel,
    default: SystemLogLevel.INFO,
  })
  @Index()
  level: SystemLogLevel;

  @Column({ type: 'text' })
  message: string;

  @Column({ length: 100, nullable: true })
  @Index()
  module: string;

  @Column({ name: 'user_id', nullable: true })
  @Index()
  userId: number;

  @Column({ name: 'ip_address', length: 45, nullable: true })
  ipAddress: string;

  @Column({ name: 'user_agent', type: 'text', nullable: true })
  userAgent: string;

  @Column({ type: 'jsonb', nullable: true })
  context: Record<string, any>;

  @Column({ type: 'text', nullable: true })
  stackTrace: string;

  @CreateDateColumn({ name: 'created_at' })
  @Index()
  createdAt: Date;
}
