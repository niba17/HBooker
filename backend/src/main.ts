// backend\src\main.ts

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
// 💡 TAMBAHKAN import untuk LoggerService
import { LoggerService } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 💡 PERBAIKAN: Secara eksplisit tentukan tipe LoggerService
  const logger: LoggerService = app.get(WINSTON_MODULE_NEST_PROVIDER);
  app.useLogger(logger);

  // Menggunakan port dari .env atau default 3000
  await app.listen(process.env.PORT ?? 3000);
}

// PERBAIKAN sebelumnya untuk no-floating-promises
void bootstrap();
