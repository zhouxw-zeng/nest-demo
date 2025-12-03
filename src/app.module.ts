import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { JwtModule } from '@nestjs/jwt';
import { CatsModule } from './cats/cats.module';
import { MaterialModule } from './material/material.module';

import { databaseConfig } from './config/database.config';
// import { CatBreed } from './cats/entities/cat-breed.entity';
// import { CatBreedRepository } from './cats/repositories/cat-breed.repository';
// import { User } from './user/entities/user.entity';
// import { UserRepository } from './user/repositories/user.repository';

@Module({
  imports: [
    TypeOrmModule.forRoot(databaseConfig),
    JwtModule.register({
      secret: 'your-secret-key',
      signOptions: { expiresIn: '1h' },
      global: true,
    }),
    CatsModule,
    UserModule,
    AuthModule,
    MaterialModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
