import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255, unique: true, nullable: false })
  username: string;

  @Column({ type: 'varchar', length: 255, nullable: false, default: '123456' })
  password: string;

  @Column({ type: 'smallint', nullable: true })
  gender: number; // 0男1女

  @Column({ type: 'date', nullable: true })
  birthdate: Date;

  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    nullable: false,
  })
  registration_date: Date;

  @Column({ type: 'text', nullable: true })
  address: string;

  @UpdateDateColumn({ type: 'timestamp', nullable: true })
  edit_date: Date;

  @Column({ type: 'text', nullable: true })
  bio: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  display_name: string;

  @Column({ type: 'varchar', length: 512, nullable: true })
  avatar_url: string;

  // 可以添加一个虚拟字段用于表示用户状态
  // 这里我们假设可以通过某些业务逻辑来禁用用户
}
