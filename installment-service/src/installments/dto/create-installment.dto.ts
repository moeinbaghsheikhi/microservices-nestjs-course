import { IsInt, IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateInstallmentDto {
  @IsNumber()
  userId: number;

  @IsNotEmpty()
  @IsString()
  productName: string;

  @IsNumber()
  @Min(1)
  totalAmount: number;

  @IsInt()
  @Min(2, { message: 'months must be at least 2' })
  months: number;
}
