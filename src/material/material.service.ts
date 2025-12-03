import { Injectable } from '@nestjs/common';
import { MaterialImageRepository } from './repositories/material-image.repository';
import { MaterialImage } from './entities/material-image.entity';
import {
  MaterialImagePaginationResponseDto,
  MaterialImageResponseDto,
  CreateMaterialImageDto,
  MaterialImageStatusEnum,
  SearchParamsDto,
} from './dto/mateial-image.dto';
import { PageResponse } from '../common/utils/dto.tuil';

@Injectable()
export class MaterialService {
  constructor(
    private readonly materialImageRepository: MaterialImageRepository,
  ) {}
  // 辅助方法：将实体转换为响应DTO
  private convertToResponseDTO(item: MaterialImage): MaterialImageResponseDto {
    return {
      id: item.id,
      imageName: item.imageName,
      imageUrl: item.filePath,
      isDisabled: item.isDisabled as unknown as MaterialImageStatusEnum,
      createTime: item.createdTime,
      updateTime: item.updatedTime,
      createById: item.createdById,
    };
  }

  // 分页查询所有材料图片
  async findImageAll(
    params?: SearchParamsDto,
  ): Promise<MaterialImagePaginationResponseDto> {
    const { data, total } =
      await this.materialImageRepository.findWithPagination(params);
    const dataList = data.map((item) => this.convertToResponseDTO(item));
    const returnData: PageResponse<MaterialImageResponseDto> = {
      dataList,
      total,
    };
    if (params?.page && params?.size) {
      returnData.page = params.page;
      returnData.size = params.size;
    }
    return returnData;
  }

  // 查询材料图片详情
  async findImageDetail(id: number): Promise<MaterialImageResponseDto> {
    const item = await this.materialImageRepository.findById(id);
    if (!item) {
      throw new Error('Material image not found');
    }
    return this.convertToResponseDTO(item);
  }

  // 创建材料图片
  async createMaterialImage(
    createDto: CreateMaterialImageDto,
  ): Promise<MaterialImageResponseDto> {
    const item = await this.materialImageRepository.create(createDto);
    return this.convertToResponseDTO(item);
  }
}
