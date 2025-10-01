import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import env from './env';

async function bootstrap() {
  const { port } = env();
  const app = await NestFactory.create(AppModule);
  await app.listen(port);
}
bootstrap();
