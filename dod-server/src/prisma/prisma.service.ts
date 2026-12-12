import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/generated/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private logger = new Logger('DB');

  constructor(private readonly configService: ConfigService) {
    const adapter = new PrismaPg({
      user: configService.getOrThrow<string>('DB_USER'),
      password: configService.getOrThrow<string>('DB_PASSWORD'),
      database: configService.getOrThrow<string>('DB_NAME'),
      host: configService.getOrThrow<string>('DB_HOST'),
      port: configService.getOrThrow<number>('DB_PORT'),
    });

    super({ adapter });
  }

  async onModuleInit() {
    const start = Date.now();

    this.logger.log('Подключение к базе данных...');

    try {
      await this.$connect();

      const ms = Date.now() - start;
      this.logger.log(`Подключение к базе данных установлено за ${ms} мс`);
    } catch (error) {
      this.logger.error('Ошибка подключения к базе данных', error);
      throw error;
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
    this.logger.warn('База данных отключена');
    try {
    } catch (error) {
      this.logger.error('Ошибка отключения базы данных', error);
    }
  }
}
