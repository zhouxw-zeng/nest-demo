import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres', // 默认用户名
  password: '123456', // 默认密码，实际使用时请修改
  database: 'nest_demo', // 我们创建的数据库名
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  synchronize: true, // 开发环境可以设置为true，生产环境设置为false
  logging: true,
  autoLoadEntities: true,
};
