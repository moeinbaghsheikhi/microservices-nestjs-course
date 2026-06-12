import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { RpcExceptionFilter } from './filters/rpc-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe());
  // app.useGlobalFilters(new RpcExceptionFilter());
  app.enableCors();

  const port = process.env.GATEWAY_PORT ?? 3000;
  
  await app.listen(port);
  console.log(`🚀 API Gateway running on port: ${port}`)
}
bootstrap();
