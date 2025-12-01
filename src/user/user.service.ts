import {
  Injectable,
  ConflictException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserRepository } from './repositories/user.repository';
import { User } from './entities/user.entity';
import {
  UserRegisterDTO,
  UserLoginDTO,
  UserDetailDTO,
  // UserUpdateDTO,
  LoginResponseDTO,
  // ApiResponse,
} from './dto/user.dto';

@Injectable()
export class UserService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly jwtService: JwtService,
  ) {}

  // 用户注册
  async register(dto: UserRegisterDTO): Promise<UserDetailDTO> {
    // 检查用户名是否已存在
    const existingUser = await this.userRepository.findByUsername(dto.username);
    if (existingUser) {
      throw new ConflictException('用户名已存在');
    }

    // 创建新用户
    const newUser = await this.userRepository.create({
      username: dto.username,
      password: dto.password || '123456', // 使用默认密码或用户提供的密码
      gender: dto.gender,
      birthdate: dto.birthdate,
      address: dto.address,
      display_name: dto.display_name,
      avatar_url: dto.avatar_url,
      bio: dto.bio,
    });

    // 转换为DTO返回
    return this.mapToUserDetailDTO(newUser);
  }

  // 根据ID获取用户（用于JWT验证）
  async getUserById(id: number): Promise<User | null> {
    return this.userRepository.findById(id);
  }

  // 用户登录
  async login(dto: UserLoginDTO): Promise<LoginResponseDTO> {
    // 查找用户
    const user = await this.userRepository.findByUsername(dto.username);
    if (!user) {
      throw new UnauthorizedException('用户名或密码错误');
    }

    // 验证密码（根据系统提示，使用简单的字符串相等比较）
    if (user.password !== dto.password) {
      throw new UnauthorizedException('用户名或密码错误');
    }

    // 生成JWT token
    const token = this.jwtService.sign({
      userId: user.id,
      username: user.username,
    });

    // 返回用户信息和token
    return {
      token,
      user: this.mapToUserDetailDTO(user),
    };
  }

  // 查询用户详情
  async getUserDetail(id: number): Promise<UserDetailDTO> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException('用户不存在');
    }

    return this.mapToUserDetailDTO(user);
  }

  // 删除用户
  async deleteUser(id: number): Promise<void> {
    const success = await this.userRepository.delete(id);
    if (!success) {
      throw new NotFoundException('用户不存在或删除失败');
    }
  }

  // 更新用户状态（启用/禁用）
  async updateUserStatus(
    id: number,
    isDisabled: boolean,
  ): Promise<UserDetailDTO> {
    // 先检查用户是否存在
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException('用户不存在');
    }

    // 根据isDisabled参数更新用户状态
    // 实际应用中应该是更新is_disabled字段
    // 这里简化处理，通过bio字段添加或移除禁用标记
    let updatedBio = user.bio || '';
    if (isDisabled) {
      // 如果要禁用用户且bio中没有禁用标记，则添加
      if (!updatedBio.startsWith('[已禁用]')) {
        updatedBio = `[已禁用] ${updatedBio}`;
      }
    } else {
      // 如果要启用用户且bio中有禁用标记，则移除
      if (updatedBio.startsWith('[已禁用]')) {
        updatedBio = updatedBio.substring('[已禁用] '.length);
      }
    }

    const updatedUser = await this.userRepository.update(id, {
      // 实际应用中应该是：is_disabled: isDisabled
      bio: updatedBio,
    });

    if (!updatedUser) {
      throw new NotFoundException('更新用户状态失败');
    }

    return this.mapToUserDetailDTO(updatedUser);
  }

  // 辅助方法：将User实体转换为UserDetailDTO
  private mapToUserDetailDTO(user: User): UserDetailDTO {
    return {
      id: user.id,
      username: user.username,
      gender: user.gender,
      birthdate: user.birthdate,
      registration_date: user.registration_date,
      address: user.address,
      edit_date: user.edit_date,
      bio: user.bio,
      display_name: user.display_name,
      avatar_url: user.avatar_url,
    };
  }
}
