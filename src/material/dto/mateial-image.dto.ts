import { PageQueryParamsDto } from '../../common/utils/dto.tuil';
// 材料图片启用状态枚举
export enum MaterialImageStatusEnum {
  ENABLED = 0, // 启用
  DISABLED = 1, // 禁用
}

// 图片素材创建DTO
export interface CreateMaterialImageDto {
  imageName: string; // 图片名称
  filePath: string; // 图片文件路径
}

// 图片素材更新DTO
export interface UpdateMaterialImageDto {
  id: number; // 图片素材ID
  imageName?: string; // 图片名称
  filePath?: string; // 图片文件路径
  isDisabled?: MaterialImageStatusEnum; // 是否禁用
}

// 图片素材响应DTO
export interface MaterialImageResponseDto {
  id: number; // 图片素材ID
  imageName: string; // 图片名称
  imageUrl: string; // 图片URL
  isDisabled: MaterialImageStatusEnum; // 是否禁用
  createTime: Date; // 创建时间
  updateTime: Date; // 更新时间
  createById: number | null; // 创建人ID
}

// 图片素材分页查询响应DTO
export interface MaterialImagePaginationResponseDto {
  dataList: MaterialImageResponseDto[]; // 数据列表
  page?: number; // 当前页码
  size?: number; // 每页数量
  total: number; // 总数
}

export interface SearchParamsDto extends PageQueryParamsDto {
  imageName?: string; // 图片名称
  isDisabled?: boolean; // 是否禁用
  createdById?: number; // 创建人ID
}
