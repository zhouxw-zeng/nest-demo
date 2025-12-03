import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { INestApplication } from '@nestjs/common';

// 端口占用时自动递增的函数
async function listenWithPortIncrement(
  app: INestApplication,
  initialPort: number,
): Promise<number> {
  let port = initialPort;
  let maxRetries = 10;

  while (maxRetries > 0) {
    try {
      await app.listen(port);
      return port;
    } catch (error) {
      // 类型断言处理错误对象
      const err = error as { code?: string };
      if (err.code === 'EADDRINUSE') {
        console.log(`Port ${port} is in use, trying port ${port + 1}...`);
        port++;
        maxRetries--;
      } else {
        throw error;
      }
    }
  }

  throw new Error(
    `All ports from ${initialPort} to ${initialPort + 10} are in use`,
  );
}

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

  // 使用环境变量PORT或默认3032端口，如果端口被占用则自动递增
  const initialPort = parseInt(process.env.PORT ?? '3032', 10);
  const usedPort = await listenWithPortIncrement(app, initialPort);

  console.log(`Application is running on: http://localhost:${usedPort}`);
  console.log(`API 文档地址: http://localhost:${usedPort}/api-docs`);
}

// 处理Promise以避免lint警告
void bootstrap().catch((error) => {
  console.error('Failed to start application:', error);
  process.exit(1);
});
