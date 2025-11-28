import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 启用CORS
  app.enableCors();

  // 配置 Swagger
  const config = new DocumentBuilder()
    .setTitle('My NestJS API')
    .setDescription('API 文档描述')
    .setVersion('1.0')
    .addTag('api')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  // 使用3032端口避免冲突
  await app.listen(process.env.PORT ?? 3032);
  console.log(
    `Application is running on: http://localhost:${process.env.PORT ?? 3032}`,
  );
  console.log(
    `API 文档地址: http://localhost:${process.env.PORT ?? 3032}/api-docs`,
  );
}
bootstrap();
