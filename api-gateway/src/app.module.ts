import { Module } from '@nestjs/common';import { ConfigModule } from '@nestjs/config';
import { CoreModule } from './core/core.module';
import { TaxiModule } from './taxi/taxi.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    
    CoreModule, TaxiModule
  ]
})
export class AppModule {}
