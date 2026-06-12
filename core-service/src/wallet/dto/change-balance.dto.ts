import { IsNumber, IsPositive } from 'class-validator';

// DTO برای افزایش/کاهش موجودی کیف پول
export class ChangeBalanceDto {
  @IsNumber()
  userId: number;

  @IsNumber()
  @IsPositive()
  amount: number;
}

