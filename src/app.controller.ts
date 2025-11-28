import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('基础接口')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @ApiOperation({ summary: '获取欢迎信息', description: '返回系统的欢迎信息' })
  @ApiResponse({ status: 200, description: '请求成功', type: String })
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
