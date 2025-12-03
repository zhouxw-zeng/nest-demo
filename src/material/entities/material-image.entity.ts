import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('material_image')
export class MaterialImage {
  @PrimaryGeneratedColumn({ name: 'id' })
  id: number;

  @Column({
    name: 'file_path',
    type: 'varchar',
    length: 255,
    comment: '图片文件路径',
  })
  filePath: string;

  @CreateDateColumn({ name: 'created_at', comment: '创建时间' })
  createdTime: Date;

  @Column({
    name: 'is_disabled',
    type: 'boolean',
    default: false,
    comment: '是否禁用',
  })
  isDisabled: boolean;

  @Column({
    name: 'image_name',
    type: 'varchar',
    length: 255,
    comment: '图片文件名',
  })
  imageName: string;

  @Column({
    name: 'created_by_id',
    type: 'int',
    nullable: true,
    default: null,
    comment: '创建人ID',
  })
  createdById: number | null;

  @UpdateDateColumn({ name: 'updated_at', comment: '更新时间' })
  updatedTime: Date;
}
