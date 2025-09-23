import { User } from 'src/auth/entities/user.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class Post {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50 })
  title: string;

  @Column({ length: 50 })
  content: string;


  @CreateDateColumn()
  createdDate: Date;
  @ManyToOne(() => User, (user) => user.posts)
  authorName: User;

  @UpdateDateColumn()
  updatedDate: Date;
}
