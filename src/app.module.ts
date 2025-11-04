import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatsController } from './cats/cats.controller';
import { CatsService } from './cats/cats.service';
import { databaseConfig } from './config/database.config';
import { CatBreed } from './cats/entities/cat-breed.entity';
import { CatBreedRepository } from './cats/repositories/cat-breed.repository';

@Module({
  imports: [
    TypeOrmModule.forRoot(databaseConfig),
    TypeOrmModule.forFeature([CatBreed]),
  ],
  controllers: [AppController, CatsController],
  providers: [AppService, CatsService, CatBreedRepository],
})
export class AppModule {}
