import {
  Controller,
  Get,
  Query,
  Param,
  Post,
  Body,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
  ApiConsumes,
  ApiBody,
} from '@nestjs/swagger';
import type { SearchParamsDto } from './dto/mateial-image.dto';
import { MaterialService } from './material.service';
import { ResponseUtil } from '../common/utils/response.util';

@ApiTags('素材管理')
@Controller('material')
export class MaterialController {
  constructor(private readonly materialService: MaterialService) {}
  @ApiOperation({ summary: '获取素材图片列表', description: '返回素材图片' })
  @ApiQuery({
    name: 'page',
    description: '页码',
    required: false,
    example: 1,
  })
  @ApiQuery({
    name: 'size',
    description: '每页大小',
    required: false,
    example: 10,
  })
  @ApiResponse({
    status: 200,
    description: '成功返回素材图片',
    schema: {
      type: 'array',
      items: {
        type: 'string',
        format: 'binary',
      },
    },
  })
  @Get('/images/list')
  async findImageAll(@Query() params: SearchParamsDto) {
    const data = await this.materialService.findImageAll(params);

    return ResponseUtil.page(data.dataList, data.total, data.page, data.size);
  }

  @ApiOperation({
    summary: '获取素材图片详情',
    description: '返回素材图片详情',
  })
  @ApiResponse({
    status: 200,
    description: '成功返回素材图片详情',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', description: '素材图片ID' },
        filePath: { type: 'string', description: '图片文件路径' },
        imageName: { type: 'string', description: '图片文件名' },
        createdTime: {
          type: 'string',
          format: 'date-time',
          description: '创建时间',
        },
        isDisabled: { type: 'boolean', description: '是否禁用' },
      },
    },
  })
  @Get('/images/detail/:id')
  async findImageDetail(@Param('id') id: number) {
    const data = await this.materialService.findImageDetail(id);
    return ResponseUtil.success(data, '成功返回素材图片详情');
  }

  @ApiOperation({
    summary: '创建素材图片',
    description: '上传并创建新的素材图片',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        imageName: { type: 'string', description: '图片名称' },
        file: { type: 'string', format: 'binary', description: '图片文件' },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: '成功创建素材图片',
    schema: {
      type: 'object',
      properties: {
        filePath: { type: 'string', description: '图片文件路径' },
        imageName: { type: 'string', description: '图片文件名' },
      },
    },
  })
  @Post('/images/create')
  @UseInterceptors(FileInterceptor('file'))
  async createMaterialImage(
    @Body('imageName') imageName: string,
    @UploadedFile() file: Express.Multer.File,
  ) {
    console.log(file, 'file-----');
    const createDto = {
      imageName,
      filePath: `E:\\Study\\study-project\\my-nest-demo\\${file.path}`,
    };
    const data = await this.materialService.createMaterialImage(createDto);
    return ResponseUtil.success(data, '成功创建素材图片');
  }
}
