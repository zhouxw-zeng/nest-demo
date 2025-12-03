/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MulterModule } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { Request } from 'express';
import { extname } from 'path';
import { MaterialController } from './material.controller';
import { MaterialService } from './material.service';
import { MaterialImage } from './entities/material-image.entity';
import { MaterialImageRepository } from './repositories/material-image.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([MaterialImage]),
    MulterModule.register({
      storage: diskStorage({
        destination: (_req, _file, cb) => {
          // 确保上传目录存在，避免路径错误
          cb(null, './uploads');
        },
        filename: (
          req: Request,
          file: Express.Multer.File,
          callback: (error: Error | null, filename: string) => void,
        ) => {
          const randomName = Array(32)
            .fill(null)
            .map(() => Math.round(Math.random() * 16).toString(16))
            .join('');
          callback(null, `${randomName}${extname(file.originalname)}`);
        },
      }),
    }),
  ],
  controllers: [MaterialController],
  providers: [MaterialService, MaterialImageRepository],
})
export class MaterialModule {}
