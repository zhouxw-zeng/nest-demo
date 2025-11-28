// 用户性别枚举
export enum UserGender {
  MALE = 0,
  FEMALE = 1,
}

// 用户注册DTO
export interface UserRegisterDTO {
  username: string; // 用户登录账号
  password: string; // 登录密码（可选，默认123456）
  gender?: UserGender; // 性别
  birthdate?: Date; // 生日
  address?: string; // 地址
  display_name?: string; // 用户名称
  avatar_url?: string; // 头像URL
  bio?: string; // 简介信息
}

// 用户登录DTO
export interface UserLoginDTO {
  username: string; // 用户登录账号
  password: string; // 登录密码
}

// 用户详情DTO
export interface UserDetailDTO {
  id: number;
  username: string;
  gender?: UserGender;
  birthdate?: Date;
  registration_date: Date;
  address?: string;
  edit_date?: Date;
  bio?: string;
  display_name?: string;
  avatar_url?: string;
}

// 用户更新DTO（用于禁用用户等操作）
export interface UserUpdateDTO {
  gender?: UserGender;
  birthdate?: Date;
  address?: string;
  display_name?: string;
  avatar_url?: string;
  bio?: string;
  is_disabled?: boolean; // 用于标记用户是否被禁用
}

// 登录响应DTO
export interface LoginResponseDTO {
  token?: string; // 可以扩展JWT token
  user: UserDetailDTO;
  message: string;
}

// 通用响应DTO
export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data?: T;
}
