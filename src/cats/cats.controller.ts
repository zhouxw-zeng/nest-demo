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

// 导入DTO接口类型
import type { CatBreedCreateDTO, CatBreedUpdateDTO } from './dto/cat-breed.dto';

@Controller('cats')
export class CatsController {
  constructor(private readonly catsService: CatsService) {}

  // 新增猫品种
  @Post('breed')
  async created(@Body() body: CatBreedCreateDTO) {
    return await this.catsService.create(body);
  }

  // 获取猫品种列表
  @Get('breed')
  async findAll(@Req() req: Request) {
    return await this.catsService.findAll(req);
  }

  // 获取单个猫品种
  @Get('breed/:id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return await this.catsService.findOne(id);
  }

  // 更新猫品种
  @Put('breed/:id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: CatBreedUpdateDTO,
  ) {
    return await this.catsService.update(id, body);
  }

  // 删除猫品种
  @Delete('breed/:id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return await this.catsService.delete(id);
  }
}
