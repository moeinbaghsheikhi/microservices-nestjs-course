import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModuleAsyncOptions } from '@nestjs/typeorm';
import { User } from '../users/entities/user.entity';
import { Wallet } from '../wallet/entities/wallet.entity';

// تنظیمات TypeORM برای اتصال به PostgreSQL
// در محیط آموزشی از synchronize: true استفاده می‌کنیم (در تولید بهتر است از migration استفاده شود)
export const typeOrmConfig: TypeOrmModuleAsyncOptions = {
  imports: [ConfigModule],
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => ({
    type: 'postgres',
    host: configService.get<string>('CORE_DB_HOST'),
    port: parseInt(configService.get<string>('CORE_DB_PORT') ?? '5432', 10),
    username: configService.get<string>('CORE_DB_USER'),
    password: configService.get<string>('CORE_DB_PASSWORD'),
    database: configService.get<string>('CORE_DB_NAME'),
    entities: [User, Wallet],
    synchronize: true,
  }),
};