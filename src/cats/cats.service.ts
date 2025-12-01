import { Injectable } from '@nestjs/common';
import { CatBreedRepository } from './repositories/cat-breed.repository';
import { CatBreed } from './entities/cat-breed.entity';
import {
  CatBreedCreateDTO,
  CatBreedUpdateDTO,
  CatBreedResponseDTO,
  CatBreedStatus,
} from './dto/cat-breed.dto';

@Injectable()
export class CatsService {
  constructor(private readonly catBreedRepository: CatBreedRepository) {}

  async findAll(params: { page: number; size: number }) {
    const { page, size } = params;
    const result = await this.catBreedRepository.findWithPagination(page, size);
    const dataList = result.data.map((item) => this.convertToResponseDTO(item));
    return {
      dataList,
      total: result.total,
    };
  }

  // 辅助方法：将实体转换为响应DTO
  private convertToResponseDTO(item: CatBreed): CatBreedResponseDTO {
    return {
      id: item.id,
      name: item.name,
      nameEn: item.nameEn,
      description: item.description,
      isDisable: item.isDisable as CatBreedStatus,
      createBy: item.createBy,
      updateBy: item.updateBy,
      createTime: item.createTime,
      updateTime: item.updateTime,
    };
  }

  async create(body: CatBreedCreateDTO): Promise<CatBreedResponseDTO> {
    console.log(body, 'body');

    const breed: Partial<CatBreed> = {
      name: body.name,
      nameEn: body.nameEn,
      description: body.description,
      isDisable: body.isDisable || CatBreedStatus.ENABLED,
      createBy: body.createBy || 'system',
      updateBy: body.updateBy || 'system',
    };

    const createdBreed = await this.catBreedRepository.create(breed);
    return this.convertToResponseDTO(createdBreed);
  }

  async findById(id: number): Promise<CatBreedResponseDTO> {
    const breed = await this.catBreedRepository.findById(id);
    if (!breed) {
      throw new Error('猫品种不存在');
    }
    return this.convertToResponseDTO(breed);
  }

  async update(
    id: number,
    body: CatBreedUpdateDTO,
  ): Promise<CatBreedResponseDTO> {
    const breed = await this.catBreedRepository.findById(id);
    if (!breed) {
      throw new Error('猫品种不存在');
    }

    const updateData: Partial<CatBreed> = {
      name: body.name,
      nameEn: body.nameEn,
      description: body.description,
      isDisable: body.isDisable,
      updateBy: body.updateBy || 'system',
      updateTime: new Date(),
    };

    const updatedBreed = await this.catBreedRepository.update(id, updateData);
    if (!updatedBreed) {
      throw new Error('更新失败');
    }
    return this.convertToResponseDTO(updatedBreed);
  }

  async delete(id: number): Promise<void> {
    const breed = await this.catBreedRepository.findById(id);
    if (!breed) {
      throw new Error('猫品种不存在');
    }

    await this.catBreedRepository.delete(id);
  }
}
