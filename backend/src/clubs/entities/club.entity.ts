import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/entity';
import { ClubMember } from './club-member.entity';
import { Poll } from '../../polls/entities/poll.entity';

export enum ClubVisibility {
  PUBLIC = 'public',
  PRIVATE = 'private',
  SECRET = 'secret',
}

@Entity('clubs')
export class Club {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  name: string;

  @Column({ unique: true, length: 150 })
  slug: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: ClubVisibility,
    default: ClubVisibility.PUBLIC,
  })
  visibility: ClubVisibility;

  @Column({ name: 'owner_id' })
  ownerId: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ type: 'jsonb', default: {} })
  metadata: Record<string, any>;

  // Relations
  @ManyToOne(() => User)
  @JoinColumn({ name: 'owner_id' })
  owner: User;

  @OneToMany(() => ClubMember, (member) => member.club, { cascade: true })
  members: ClubMember[];

  @OneToMany(() => Poll, (poll) => poll.club)
  polls: Poll[];
}
