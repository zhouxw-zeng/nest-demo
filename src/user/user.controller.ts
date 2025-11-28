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
  UserDetailDTO,
  LoginResponseDTO,
  ApiResponse,
} from './dto/user.dto';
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
  @ApiBody({ description: '用户注册信息' })
  @ApiResponseSwagger({
    status: 200,
    description: '注册成功',
  })
  @ApiResponseSwagger({ status: 409, description: '用户名已存在' })
  @HttpCode(200)
  async register(
    @Body() registerDTO: UserRegisterDTO,
  ): Promise<ApiResponse<UserDetailDTO>> {
    return this.userService.register(registerDTO);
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
  async login(@Body() loginDTO: UserLoginDTO): Promise<LoginResponseDTO> {
    return this.userService.login(loginDTO);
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
  async getUserDetail(
    @Param('id') id: number,
  ): Promise<ApiResponse<UserDetailDTO>> {
    return this.userService.getUserDetail(id);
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
  @ApiResponseSwagger({ status: 404, description: '用户不存在或删除失败' })
  async deleteUser(@Param('id') id: number): Promise<ApiResponse<void>> {
    return this.userService.deleteUser(id);
  }

  @Post(':id/disable')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: '禁用用户',
    description: '根据用户ID禁用用户账号（需要认证）',
  })
  @ApiParam({ name: 'id', description: '用户ID', type: Number })
  @ApiResponseSwagger({
    status: 200,
    description: '用户已禁用',
  })
  @ApiResponseSwagger({ status: 404, description: '用户不存在' })
  @HttpCode(200)
  async disableUser(
    @Param('id') id: number,
  ): Promise<ApiResponse<UserDetailDTO>> {
    return this.userService.disableUser(id);
  }
}
