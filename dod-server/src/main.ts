import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { join } from 'node:path';
import { getCorsConfig } from './config/cors.config';
import { static as expressStatic } from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = app.get(ConfigService);

  app.setGlobalPrefix('api');
  app
    .getHttpAdapter()
    .getInstance()
    .use('/uploads', expressStatic(join(process.cwd(), 'uploads')));

  const logger = new Logger();

  app.enableCors(getCorsConfig(config));

  const port = config.getOrThrow<number>('PORT');
  const host = config.getOrThrow<string>('HOST');

  await app.listen(port);

  logger.log(`Backend  ${host}:${port}`);
  logger.log(`Swagger ${host}:${port}/docs`);
}
bootstrap();
