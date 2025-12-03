// 公共分页响应DTO
export interface PageResponse<T> {
  dataList: T[];
  total: number;
  page?: number;
  size?: number;
}

// 公共分页查询参数DTO
export interface PageQueryParamsDto {
  page?: number; // 当前页码
  size?: number; // 每页数量
  startDate?: Date; // 开始时间
  endDate?: Date; // 结束时间
}
