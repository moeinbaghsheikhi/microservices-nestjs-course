import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './entities/user.entity';
import { WalletModule } from 'src/wallet/wallet.module';
// import { WalletService } from 'src/wallet/wallet.service';

@Module({
  imports: [TypeOrmModule.forFeature([User]), WalletModule],
  providers: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}