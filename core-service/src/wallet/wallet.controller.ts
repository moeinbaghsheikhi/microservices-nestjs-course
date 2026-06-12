import { Controller } from '@nestjs/common';
import {
  MessagePattern,
  Payload,
  RpcException,
} from '@nestjs/microservices';
import { ValidationPipe } from '@nestjs/common';
import { WalletService } from './wallet.service';
import { GetBalanceDto } from './dto/get-balance.dto';
import { ChangeBalanceDto } from './dto/change-balance.dto';

// این کنترلر MessagePattern های مربوط به کیف پول را مدیریت می‌کند
// Gateway از طریق TCP و cmd های مشخص شده با این سرویس صحبت می‌کند.
@Controller()
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  // use-case: دریافت موجودی کیف پول کاربر
  // Gateway → (TCP, cmd=wallet_get_balance) → Core Service
  @MessagePattern({ cmd: 'wallet_get_balance' })
  async getBalance(
    @Payload()
    dto: GetBalanceDto,
  ) {
    try {
      const balance = await this.walletService.getBalance(dto.userId);
      return balance;
    } catch (error) {
      if (error instanceof RpcException) {
        throw error;
      }
      throw new RpcException(error.message ?? 'Get balance failed');
    }
  }

  // use-case: افزایش موجودی کیف پول (واریز)
  // Gateway → (TCP, cmd=wallet_deposit) → Core Service
  @MessagePattern({ cmd: 'wallet_deposit' })
  async deposit(
    @Payload()
    dto: ChangeBalanceDto,
  ) {
    try {
      const newBalance = await this.walletService.deposit(
        dto.userId,
        dto.amount,
      );
      return { balance: newBalance };
    } catch (error) {
      if (error instanceof RpcException) {
        throw error;
      }
      throw new RpcException(error.message ?? 'Deposit failed');
    }
  }

  // use-case: کاهش موجودی کیف پول (برداشت)
  // Gateway → (TCP, cmd=wallet_withdraw) → Core Service
  @MessagePattern({ cmd: 'wallet_withdraw' })
  async withdraw(
    @Payload()
    dto: ChangeBalanceDto,
  ) {
    try {
      const newBalance = await this.walletService.withdraw(
        dto.userId,
        dto.amount,
      );
      return { balance: newBalance };
    } catch (error) {
      if (error instanceof RpcException) {
        throw error;
      }
      throw new RpcException(error.message ?? 'Withdraw failed');
    }
  }
}

