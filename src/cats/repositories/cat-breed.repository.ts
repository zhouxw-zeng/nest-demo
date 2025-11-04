import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CatBreed } from '../entities/cat-breed.entity';

@Injectable()
export class CatBreedRepository {
  constructor(
    @InjectRepository(CatBreed)
    private readonly repository: Repository<CatBreed>,
  ) {}

  // 创建猫品种
  async create(breed: Partial<CatBreed>): Promise<CatBreed> {
    return await this.repository.save(breed);
  }

  // 查询所有猫品种
  async findAll(): Promise<CatBreed[]> {
    return await this.repository.find();
  }

  // 根据ID查询猫品种
  async findById(id: number): Promise<CatBreed | null> {
    return await this.repository.findOne({ where: { id } });
  }

  // 更新猫品种
  async update(id: number, breed: Partial<CatBreed>): Promise<CatBreed | null> {
    const existingBreed = await this.findById(id);
    if (!existingBreed) {
      return null;
    }
    await this.repository.update(id, breed);
    return await this.findById(id);
  }

  // 删除猫品种
  async delete(id: number): Promise<boolean> {
    const result = await this.repository.delete(id);
    return (
      result.affected !== undefined &&
      result.affected !== null &&
      result.affected > 0
    );
  }

  // 分页查询
  async findWithPagination(
    page: number = 1,
    pageSize: number = 10,
  ): Promise<{ data: CatBreed[]; total: number }> {
    const [data, total] = await this.repository.findAndCount({
      skip: (page - 1) * pageSize,
      take: pageSize,
    });
    return { data, total };
  }

  // 查询启用状态的猫品种
  async findEnabled(): Promise<CatBreed[]> {
    return await this.repository.find({ where: { isDisable: 0 } });
  }
}
