import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
} from 'typeorm';
import { Show } from './show.entity';

@Entity('tags')
export class Tag {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, length: 100 })
  name: string;

  @Column({ length: 50, nullable: true })
  type: string;

  // Relations
  @ManyToMany(() => Show, (show) => show.tags)
  shows: Show[];
}
