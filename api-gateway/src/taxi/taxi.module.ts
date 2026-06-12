import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { TAXI_SERVEICE } from 'src/constants/microservices-name';
import { ConfigService } from '@nestjs/config';
import { TaxiController } from './taxi.controller';
import { CoreModule } from 'src/core/core.module';

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: TAXI_SERVEICE,
        inject: [ConfigService],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.get('TAXI_SERVICE_HOST') ?? '127.0.0.1',
            port: configService.get('TAXI_SERVICE_PORT') ?? 4002
          }
        })
      }
    ]), CoreModule
  ],
  controllers: [TaxiController],
})
export class TaxiModule {}
