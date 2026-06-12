import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { User } from '../users/entities/user.entity';
import { Wallet } from '../wallet/entities/wallet.entity';

// AuthModule مسئول ثبت‌نام، ورود و تولید JWT است
@Module({
  imports: [
    ConfigModule,
    TypeOrmModule.forFeature([User, Wallet]),
    // تنظیم JwtModule با استفاده از env ها
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: () => ({
        secret: 'JWT_SECRET',
        signOptions: {
          expiresIn: '3600s',
        },
      }),
    }),
  ],
  providers: [AuthService],
  controllers: [AuthController],
})
export class AuthModule {}

