import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ResponseUtil } from './common/utils/response.util';

@ApiTags('基础接口')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @ApiOperation({ summary: '获取欢迎信息', description: '返回系统的欢迎信息' })
  @ApiResponse({ status: 200, description: '请求成功' })
  @Get()
  getHello() {
    const data = this.appService.getHello();
    return ResponseUtil.success(data, '获取欢迎信息成功');
  }
}
