import { Injectable } from '@nestjs/common';
import { Request } from 'express';
import { CatBreedRepository } from './repositories/cat-breed.repository';
import { CatBreed } from './entities/cat-breed.entity';
import {
  CatBreedCreateDTO,
  CatBreedUpdateDTO,
  CatBreedResponseDTO,
  CatBreedPaginationResponseDTO,
  ApiResponse,
  CatBreedStatus,
} from './dto/cat-breed.dto';

@Injectable()
export class CatsService {
  constructor(private readonly catBreedRepository: CatBreedRepository) {}

  async findAll(
    req: Request,
  ): Promise<
    ApiResponse<CatBreedPaginationResponseDTO | CatBreedResponseDTO[]>
  > {
    // 如果有分页参数
    if (req.query.page && req.query.pageSize) {
      // 安全地获取分页参数，确保最终值为字符串
      const getStringValue = (value: any): string => {
        if (typeof value === 'string') return value;
        if (Array.isArray(value) && value.length > 0) return String(value[0]);
        return String(value);
      };

      const pageValue = getStringValue(req.query.page);
      const pageSizeValue = getStringValue(req.query.pageSize);

      const page = parseInt(pageValue, 10) || 1;
      const pageSize = parseInt(pageSizeValue, 10) || 10;
      const result = await this.catBreedRepository.findWithPagination(
        page,
        pageSize,
      );
      const paginationResult = {
        id: '分页查询结果',
        dataList: result.data.map((item) => this.convertToResponseDTO(item)),
        total: result.total,
        currentPage: page,
        pageSize: pageSize,
      };
      return {
        code: 200,
        message: '查询成功',
        data: paginationResult,
      };
    }

    // 普通查询
    const breeds = await this.catBreedRepository.findAll();
    const dataList = breeds.map((item) => this.convertToResponseDTO(item));
    return {
      code: 200,
      message: '查询成功',
      data: dataList,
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

  async create(
    body: CatBreedCreateDTO,
  ): Promise<ApiResponse<CatBreedResponseDTO>> {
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
    const responseDTO = this.convertToResponseDTO(createdBreed);

    return {
      code: 201,
      message: '猫品种创建成功',
      data: responseDTO,
    };
  }

  async findOne(id: number): Promise<ApiResponse<CatBreedResponseDTO>> {
    const breed = await this.catBreedRepository.findById(id);
    if (!breed) {
      return {
        code: 404,
        message: '猫品种不存在',
      };
    }
    return {
      code: 200,
      message: '查询成功',
      data: this.convertToResponseDTO(breed),
    };
  }

  async update(
    id: number,
    body: CatBreedUpdateDTO,
  ): Promise<ApiResponse<CatBreedResponseDTO>> {
    const breed: Partial<CatBreed> = {
      name: body.name,
      nameEn: body.nameEn,
      description: body.description,
      isDisable: body.isDisable,
      updateBy: body.updateBy || 'system',
    };

    const updatedBreed = await this.catBreedRepository.update(id, breed);
    if (!updatedBreed) {
      return {
        code: 404,
        message: '猫品种不存在或更新失败',
      };
    }

    const responseDTO = this.convertToResponseDTO(updatedBreed);
    return {
      code: 200,
      message: '猫品种更新成功',
      data: responseDTO,
    };
  }

  async delete(id: number): Promise<ApiResponse<void>> {
    const success = await this.catBreedRepository.delete(id);
    if (!success) {
      return {
        code: 404,
        message: '猫品种不存在或删除失败',
      };
    }
    return {
      code: 200,
      message: '猫品种删除成功',
    };
  }
}
