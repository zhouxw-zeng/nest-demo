import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MaterialController } from './material.controller';
import { MaterialService } from './material.service';
import { MaterialImage } from './entities/material-image.entity';
import { MaterialImageRepository } from './repositories/material-image.repository';

@Module({
  imports: [TypeOrmModule.forFeature([MaterialImage])],
  controllers: [MaterialController],
  providers: [MaterialService, MaterialImageRepository],
})
export class MaterialModule {}
