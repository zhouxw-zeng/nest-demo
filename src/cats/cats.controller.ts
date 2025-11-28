import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Req,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { CatsService } from './cats.service';
import type { Request } from 'express';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';

// 导入DTO接口类型
import type { CatBreedCreateDTO, CatBreedUpdateDTO } from './dto/cat-breed.dto';

@ApiTags('猫品种管理')
@Controller('cats')
export class CatsController {
  constructor(private readonly catsService: CatsService) {}

  // 新增猫品种
  @ApiOperation({
    summary: '新增猫品种',
    description: '创建一个新的猫品种记录',
  })
  @ApiBody({ type: Object, description: '猫品种创建参数' })
  @ApiResponse({ status: 200, description: '创建成功', type: Object })
  @ApiResponse({ status: 400, description: '请求参数错误' })
  @Post('breed')
  async created(@Body() body: CatBreedCreateDTO) {
    return await this.catsService.create(body);
  }

  // 获取猫品种列表
  @ApiOperation({
    summary: '获取猫品种列表',
    description: '分页查询猫品种列表',
  })
  @ApiResponse({ status: 200, description: '查询成功', type: Object })
  @Get('breed/list')
  async findAll(@Req() req: Request) {
    return await this.catsService.findAll(req);
  }

  // 获取单个猫品种
  @ApiOperation({
    summary: '获取单个猫品种',
    description: '根据ID查询指定的猫品种信息',
  })
  @ApiParam({ name: 'id', description: '猫品种ID', type: Number })
  @ApiResponse({ status: 200, description: '查询成功', type: Object })
  @ApiResponse({ status: 404, description: '记录不存在' })
  @Get('breed/:id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return await this.catsService.findOne(id);
  }

  // 更新猫品种
  @ApiOperation({
    summary: '更新猫品种',
    description: '更新指定ID的猫品种信息',
  })
  @ApiParam({ name: 'id', description: '猫品种ID', type: Number })
  @ApiBody({ type: Object, description: '猫品种更新参数' })
  @ApiResponse({ status: 200, description: '更新成功', type: Object })
  @ApiResponse({ status: 400, description: '请求参数错误' })
  @ApiResponse({ status: 404, description: '记录不存在' })
  @Put('breed/:id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: CatBreedUpdateDTO,
  ) {
    return await this.catsService.update(id, body);
  }

  // 删除猫品种
  @ApiOperation({
    summary: '删除猫品种',
    description: '删除指定ID的猫品种记录',
  })
  @ApiParam({ name: 'id', description: '猫品种ID', type: Number })
  @ApiResponse({ status: 200, description: '删除成功', type: Object })
  @ApiResponse({ status: 404, description: '记录不存在' })
  @Delete('breed/:id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return await this.catsService.delete(id);
  }
}
