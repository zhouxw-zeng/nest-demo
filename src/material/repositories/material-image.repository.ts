import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  Repository,
  Like,
  Between,
  MoreThanOrEqual,
  LessThanOrEqual,
  FindManyOptions,
  FindOptionsWhere,
} from 'typeorm';
import { SearchParamsDto } from '../dto/mateial-image.dto';
import { MaterialImage } from '../entities/material-image.entity';

@Injectable()
export class MaterialImageRepository {
  constructor(
    @InjectRepository(MaterialImage)
    private readonly materialImageRepository: Repository<MaterialImage>,
  ) {}

  // 创建材料图片
  async create(image: Partial<MaterialImage>): Promise<MaterialImage> {
    return await this.materialImageRepository.save(image);
  }

  // 查询所有材料图片
  async findAll(): Promise<MaterialImage[]> {
    return await this.materialImageRepository.find();
  }

  // 根据ID查询材料图片
  async findById(id: number): Promise<MaterialImage | null> {
    return await this.materialImageRepository.findOne({ where: { id } });
  }

  // 更新材料图片
  async update(
    id: number,
    image: Partial<MaterialImage>,
  ): Promise<MaterialImage | null> {
    const existingImage = await this.findById(id);
    if (!existingImage) {
      return null;
    }
    await this.materialImageRepository.update(id, image);
    return await this.findById(id);
  }

  // 删除材料图片
  async delete(id: number): Promise<boolean> {
    const result = await this.materialImageRepository.delete(id);
    return (
      result.affected !== undefined &&
      result.affected !== null &&
      result.affected > 0
    );
  }

  // 分页查询方法，支持搜索条件和智能分页
  async findWithPagination(
    options?: SearchParamsDto,
  ): Promise<{ data: MaterialImage[]; total: number }> {
    // 查询选项
    const queryOptions: FindManyOptions<MaterialImage> = {
      order: { createdTime: 'DESC' }, // 默认按创建时间倒序
    };

    // 创建独立的 where 对象
    const where: FindOptionsWhere<MaterialImage> = {};

    // 图片名称模糊查询
    if (options?.imageName) {
      where.imageName = Like(`%${options.imageName}%`);
    }

    // 创建时间区间查询
    if (options?.startDate && options?.endDate) {
      // 同时有开始和结束时间，使用Between操作符
      where.createdTime = Between(options.startDate, options.endDate);
    } else if (options?.startDate) {
      // 只有开始时间
      where.createdTime = MoreThanOrEqual(options.startDate);
    } else if (options?.endDate) {
      // 只有结束时间
      where.createdTime = LessThanOrEqual(options.endDate);
    }

    // 其他条件查询 - 暂时注释掉，测试是否能返回所有数据
    // if (options?.isDisabled !== undefined) {
    //   where.isDisabled = options.isDisabled;
    // }
    // if (options?.createdById) {
    //   where.createdById = options.createdById;
    // }

    // 将 where 对象赋值给 queryOptions
    queryOptions.where = where;

    // 智能分页：如果传递了page和pageSize参数则分页，否则查询全部
    const hasPagination =
      options?.page !== undefined && options?.size !== undefined;
    if (hasPagination) {
      const page = Math.max(1, options.page!);
      const pageSize = Math.max(1, options.size!);
      queryOptions.skip = (page - 1) * pageSize;
      queryOptions.take = pageSize;
    }

    // 执行查询
    console.log('查询条件:', where);
    console.log('查询选项:', queryOptions);
    const [data, total] =
      await this.materialImageRepository.findAndCount(queryOptions);
    console.log('查询结果 - 数据:', data);
    console.log('查询结果 - 总数:', total);
    return { data, total };
  }
}
