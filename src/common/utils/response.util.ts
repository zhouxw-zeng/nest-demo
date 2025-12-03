// 基础响应接口
export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
}

// 分页响应数据接口
export interface PageData<T = any> {
  total: number;
  page?: number | null;
  size?: number | null;
  dataList: T[];
}

// 分页响应接口
export interface ApiPageResponse<T = any> extends ApiResponse<PageData<T>> {
  data: PageData<T>;
}

// 响应状态码
export enum ResponseCode {
  SUCCESS = 200,
  ERROR = 500,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
}

/**
 * 响应工具类
 */
export class ResponseUtil {
  /**
   * 成功响应
   * @param data 响应数据
   * @param message 响应消息
   * @returns 标准响应格式
   */
  static success<T = any>(
    data: T = {} as T,
    message: string = '操作成功',
  ): ApiResponse<T> {
    return {
      code: ResponseCode.SUCCESS,
      message,
      data,
    };
  }

  /**
   * 分页响应
   * @param dataList 数据列表
   * @param total 总条数
   * @param page 页码
   * @param size 每页大小
   * @param message 响应消息
   * @returns 分页响应格式
   */
  static page<T = any>(
    dataList: T[],
    total: number,
    page?: number | null,
    size?: number | null,
    message: string = '操作成功',
  ): ApiPageResponse<T> {
    return {
      code: ResponseCode.SUCCESS,
      message,
      data: {
        total,
        page,
        size,
        dataList,
      },
    };
  }

  /**
   * 错误响应
   * @param message 错误消息
   * @param code 错误码
   * @returns 错误响应格式
   */
  static error(
    message: string = '操作失败',
    code: number = ResponseCode.ERROR,
  ): ApiResponse<null> {
    return {
      code,
      message,
      data: null,
    };
  }
}
