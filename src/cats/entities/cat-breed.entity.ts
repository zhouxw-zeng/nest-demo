import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('cats_breed')
export class CatBreed {
  @PrimaryGeneratedColumn({ name: 'id' })
  id: number;

  @Column({
    name: 'name',
    type: 'varchar',
    length: 100,
    nullable: false,
    comment: '品种名称',
  })
  name: string;

  @Column({
    name: 'name_en',
    type: 'varchar',
    length: 100,
    nullable: true,
    comment: '英文名称',
  })
  nameEn: string;

  @Column({
    name: 'description',
    type: 'text',
    nullable: true,
    comment: '特点描述',
  })
  description: string;

  @Column({
    name: 'is_disable',
    type: 'int',
    default: 0,
    comment: '是否禁用 0:启用 1:禁用',
  })
  isDisable: number;

  @Column({
    name: 'create_by',
    type: 'varchar',
    length: 50,
    nullable: true,
    comment: '创建人',
  })
  createBy: string;

  @Column({
    name: 'update_by',
    type: 'varchar',
    length: 50,
    nullable: true,
    comment: '更新人',
  })
  updateBy: string;

  @CreateDateColumn({
    name: 'create_time',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    comment: '创建时间',
  })
  createTime: Date;

  @UpdateDateColumn({
    name: 'update_time',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
    comment: '更新时间',
  })
  updateTime: Date;
}
