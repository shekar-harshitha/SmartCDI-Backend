import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { LoggerService } from './logger.service';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const bodyParser = require('body-parser');
  const app = await NestFactory.create(AppModule, { cors:true });
  const logger = app.get(LoggerService);
  app.useLogger(logger);
  app.useGlobalPipes(new ValidationPipe());
  app.use(bodyParser.json({ limit: '50mb' }));
  await app.listen(3000);
}
bootstrap();
