import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CatsController } from './cats.controller';
import { CatsService } from './cats.service';
import { CatBreed } from './entities/cat-breed.entity';
import { CatBreedRepository } from './repositories/cat-breed.repository';

@Module({
  imports: [TypeOrmModule.forFeature([CatBreed])],
  controllers: [CatsController],
  providers: [CatsService, CatBreedRepository],
})
export class CatsModule {}
