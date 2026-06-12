import { Module } from '@nestjs/common';
import { CoreService } from './core.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { CORE_SERVEICE } from 'src/constants/microservices-name';
import { ConfigService } from '@nestjs/config';
import { UsersController } from './controllers/users.controller';
import { WalletController } from './controllers/wallet.controller';
import { AuthController } from './controllers/auth.controller';

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: CORE_SERVEICE,
        inject: [ConfigService],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.get('CORE_SERVICE_HOST') ?? '127.0.0.1',
            port: configService.get('CORE_SERVICE_PORT') ?? 4001
          }
        })
      }
    ])
  ],
  controllers: [UsersController, WalletController, AuthController],
  providers: [CoreService],
  exports: [CoreService]
})
export class CoreModule {}
