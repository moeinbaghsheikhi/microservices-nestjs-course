import { Body, Controller, Get, Param, Patch, Request, UseGuards } from '@nestjs/common';
import { CoreService } from '../core.service';
import { ChangeBalanceDto } from '../dto/change-balance.dto';

@Controller('wallet')
export class WalletController {
  constructor(private readonly coreService: CoreService) {}

  /**
   * دریافت موجودی کیف پول کاربر.
   * userId فقط از توکن (request.user) گرفته می‌شود، نه از URL.
   */
  @Get('balance/:id')
  getBalance(@Param('id') id: number) {
    return this.coreService.send('wallet_get_balance', {
      userId: String(id),
    });
  }

  /**
   * شارژ کیف پول. userId از توکن.
   */
  @Patch('deposit')
  deposit(@Body() dto: ChangeBalanceDto) {
    return this.coreService.send('wallet_deposit', {
      userId: dto.userId,
      amount: dto.amount,
    });
  }

  /**
   * برداشت از کیف پول. userId از توکن.
   */
  @Patch('withdraw')
  withdraw(@Body() dto: ChangeBalanceDto) {
    return this.coreService.send('wallet_withdraw', {
      userId: dto.userId,
      amount: dto.amount,
    });
  }
}
