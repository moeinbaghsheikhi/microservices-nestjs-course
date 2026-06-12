import { IsNumber } from 'class-validator';

// DTO ساده برای دریافت موجودی کیف پول بر اساس userId
export class GetBalanceDto {
  @IsNumber()
  userId: number;
}

