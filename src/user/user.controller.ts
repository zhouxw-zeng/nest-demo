import {
  Controller,
  Post,
  Get,
  Delete,
  Param,
  Body,
  HttpCode,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import type {
  UserRegisterDTO,
  UserLoginDTO,
  UserUpdateDTO,
  // UserDetailDTO,
  // LoginResponseDTO,
} from './dto/user.dto';
import { ResponseUtil } from '../common/utils/response.util';
import {
  ApiTags,
  ApiOperation,
  ApiResponse as ApiResponseSwagger,
  ApiParam,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('用户管理') // API分类标签
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('register')
  @ApiOperation({ summary: '用户注册', description: '创建新用户账号' })
  @ApiBody({
    description: '用户注册信息',
    schema: {
      type: 'object',
      properties: {
        username: { type: 'string', description: '用户登录账号' },
        password: { type: 'string', description: '登录密码' },
      },
      required: ['username', 'password'],
    },
  })
  @ApiResponseSwagger({
    status: 200,
    description: '注册成功',
  })
  @ApiResponseSwagger({ status: 409, description: '用户名已存在' })
  @HttpCode(200)
  async register(@Body() registerDTO: UserRegisterDTO) {
    const data = await this.userService.register(registerDTO);
    return ResponseUtil.success(data, '注册成功');
  }

  @Post('login')
  @ApiOperation({ summary: '用户登录', description: '用户账号登录验证' })
  @ApiBody({
    description: '登录信息',
    schema: {
      type: 'object',
      properties: {
        username: { type: 'string', description: '用户登录账号' },
        password: { type: 'string', description: '登录密码' },
      },
      required: ['username', 'password'],
    },
  })
  @ApiResponseSwagger({
    status: 200,
    description: '登录成功',
  })
  @ApiResponseSwagger({ status: 401, description: '用户名或密码错误' })
  @HttpCode(200)
  async login(@Body() loginDTO: UserLoginDTO) {
    const data = await this.userService.login(loginDTO);
    return ResponseUtil.success(data, '登录成功');
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: '查询用户详情',
    description: '根据用户ID查询用户详细信息（需要认证）',
  })
  @ApiParam({ name: 'id', description: '用户ID', type: Number })
  @ApiResponseSwagger({
    status: 200,
    description: '查询成功',
  })
  @ApiResponseSwagger({ status: 404, description: '用户不存在' })
  async getUserDetail(@Param('id') id: number) {
    const data = await this.userService.getUserDetail(id);
    return ResponseUtil.success(data, '获取用户详情成功');
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: '删除用户',
    description: '根据用户ID删除用户账号（需要认证）',
  })
  @ApiParam({ name: 'id', description: '用户ID', type: Number })
  @ApiResponseSwagger({
    status: 200,
    description: '删除成功',
  })
  @ApiResponseSwagger({ status: 404, description: '用户不存在' })
  async deleteUser(@Param('id') id: number) {
    await this.userService.deleteUser(id);
    return ResponseUtil.success(null, '删除成功');
  }

  @Post('status/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: '变更用户状态',
    description: '根据用户ID切换用户启用/禁用状态（需要认证）',
  })
  @ApiParam({ name: 'id', description: '用户ID', type: Number })
  @ApiBody({
    description: '用户状态信息',
    schema: {
      type: 'object',
      properties: {
        is_disabled: { type: 'boolean', description: '是否禁用用户' },
      },
      required: ['is_disabled'],
    },
  })
  @ApiResponseSwagger({
    status: 200,
    description: '用户状态更新成功',
  })
  @ApiResponseSwagger({ status: 404, description: '用户不存在' })
  @HttpCode(200)
  async updateUserStatus(
    @Param('id') id: number,
    @Body() updateDTO: UserUpdateDTO,
  ) {
    // 确保is_disabled参数存在
    const isDisabled = updateDTO.is_disabled ?? false;
    const data = await this.userService.updateUserStatus(id, isDisabled);
    return ResponseUtil.success(data, isDisabled ? '用户已禁用' : '用户已启用');
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: '退出登录',
    description: '用户退出当前登录状态（需要认证）',
  })
  @ApiResponseSwagger({
    status: 200,
    description: '退出登录成功',
  })
  @HttpCode(200)
  logout() {
    // JWT是无状态的，退出登录主要由前端删除token实现
    // 这里返回成功响应即可
    return ResponseUtil.success(null, '退出登录成功');
  }
}
