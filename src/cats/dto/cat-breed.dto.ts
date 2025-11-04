// 猫品种状态枚举
export enum CatBreedStatus {
  ENABLED = 0, // 启用
  DISABLED = 1, // 禁用
}

// 猫品种创建DTO
export interface CatBreedCreateDTO {
  name: string; // 品种名称
  nameEn?: string; // 英文名称
  description?: string; // 特点描述
  isDisable?: CatBreedStatus; // 状态
  createBy?: string; // 创建人
  updateBy?: string; // 更新人
}

// 猫品种更新DTO
export interface CatBreedUpdateDTO {
  name?: string; // 品种名称
  nameEn?: string; // 英文名称
  description?: string; // 特点描述
  isDisable?: CatBreedStatus; // 状态
  updateBy?: string; // 更新人
}

// 猫品种响应DTO
export interface CatBreedResponseDTO {
  id: number; // 唯一ID
  name: string; // 品种名称
  nameEn?: string; // 英文名称
  description?: string; // 特点描述
  isDisable: CatBreedStatus; // 状态
  createBy?: string; // 创建人
  updateBy?: string; // 更新人
  createTime: Date; // 创建时间
  updateTime: Date; // 更新时间
}

// 分页查询结果DTO
export interface CatBreedPaginationResponseDTO {
  id: string; // 分页查询结果标识
  dataList: CatBreedResponseDTO[]; // 数据列表
  total: number; // 总数
  currentPage: number; // 当前页码
  pageSize: number; // 每页数量
}

// 统一API响应格式
export interface ApiResponse<T = any> {
  code: number; // 响应状态码
  message: string; // 响应消息
  data?: T; // 响应数据
}

// 操作结果DTO
export interface OperationResultDTO {
  message: string; // 操作消息
}
