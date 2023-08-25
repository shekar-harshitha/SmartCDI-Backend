import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { LoggerService } from './logger.service';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {cors:true});
  const logger = app.get(LoggerService);
  app.useLogger(logger);
  app.useGlobalPipes(new ValidationPipe)
  await app.listen(3000);
}
bootstrap();
