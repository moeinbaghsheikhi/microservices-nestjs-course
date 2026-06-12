import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const host = process.env.CORE_HOST ?? '127.0.0.1';
  const port = parseInt(process.env.CORE_PORT ?? '4001');

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
    transport: Transport.TCP,
    options: {
      host,
      port
    }
  });
  await app.listen();
  console.log(`Core microservice (TCP) is listening on ${host}:${port}`);
}
bootstrap();
