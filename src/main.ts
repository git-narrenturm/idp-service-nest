import * as helmet from 'helmet';
import * as rateLimit from 'express-rate-limit';
import { NestFactory, Reflector } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { AppModule } from './app.module';
import { setupSwagger } from '@swagger/swagger.setup';
import { ClassSerializerInterceptor } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();
  app.setGlobalPrefix('api');
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

  setupSwagger(app);

  // // Базовые заголовки безопасности
  // app.use(helmet());

  // // Простая защита от брутфорса/DoS
  // app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 300 }));

  const config = app.get(ConfigService);
  const port = config.get('SERVER_PORT') || 3000;

  await app.listen(port);
  console.log(`IDP запущен на порту ${port}`);
}
bootstrap();
