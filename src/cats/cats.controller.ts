import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  // Req,
  Param,
  Body,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { CatsService } from './cats.service';
import type { Request } from 'express';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
  ApiQuery,
} from '@nestjs/swagger';
import { ResponseUtil } from '../common/utils/response.util';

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
  @ApiResponse({ status: 200, description: '创建成功' })
  @ApiResponse({ status: 400, description: '请求参数错误' })
  @Post('breed')
  async created(@Body() body: CatBreedCreateDTO) {
    const data = await this.catsService.create(body);
    return ResponseUtil.success(data, '猫品种创建成功');
  }

  // 获取猫品种列表
  @ApiOperation({
    summary: '获取猫品种列表',
    description: '分页查询猫品种列表',
  })
  @ApiQuery({ name: 'page', description: '页码', required: false, example: 1 })
  @ApiQuery({
    name: 'size',
    description: '每页大小',
    required: false,
    example: 10,
  })
  @ApiResponse({ status: 200, description: '查询成功' })
  @Get('breed/list')
  async findAll(
    @Query('page', ParseIntPipe) page: number = 1,
    @Query('size', ParseIntPipe) size: number = 10,
  ) {
    const { dataList, total } = await this.catsService.findAll({ page, size });
    return ResponseUtil.page(dataList, total, page, size, '获取猫品种列表成功');
  }

  // 获取单个猫品种
  @ApiOperation({
    summary: '获取单个猫品种',
    description: '根据ID查询指定的猫品种信息',
  })
  @ApiParam({ name: 'id', description: '猫品种ID', type: Number })
  @ApiResponse({ status: 200, description: '查询成功' })
  @ApiResponse({ status: 404, description: '记录不存在' })
  @Get('breed/:id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const data = await this.catsService.findById(id);
    return ResponseUtil.success(data, '获取猫品种信息成功');
  }

  // 更新猫品种
  @ApiOperation({
    summary: '更新猫品种',
    description: '更新指定ID的猫品种信息',
  })
  @ApiParam({ name: 'id', description: '猫品种ID', type: Number })
  @ApiBody({ type: Object, description: '猫品种更新参数' })
  @ApiResponse({ status: 200, description: '更新成功' })
  @ApiResponse({ status: 400, description: '请求参数错误' })
  @ApiResponse({ status: 404, description: '记录不存在' })
  @Put('breed/:id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: CatBreedUpdateDTO,
  ) {
    const data = await this.catsService.update(id, body);
    return ResponseUtil.success(data, '猫品种更新成功');
  }

  // 删除猫品种
  @ApiOperation({
    summary: '删除猫品种',
    description: '删除指定ID的猫品种记录',
  })
  @ApiParam({ name: 'id', description: '猫品种ID', type: Number })
  @ApiResponse({ status: 200, description: '删除成功' })
  @ApiResponse({ status: 404, description: '记录不存在' })
  @Delete('breed/:id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.catsService.delete(id);
    return ResponseUtil.success(null, '猫品种删除成功');
  }
}
