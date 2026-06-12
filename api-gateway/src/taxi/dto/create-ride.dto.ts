import { IsNotEmpty, IsNumber, IsPositive, IsString } from 'class-validator';

/** DTO ایجاد سفر جدید. موجودی در Gateway چک می‌شود. */
export class CreateRideDto {
  @IsNumber()
  @IsNotEmpty()
  userId: number;

  @IsString()
  @IsNotEmpty()
  from: string;

  @IsString()
  @IsNotEmpty()
  to: string;

  @IsNumber()
  @IsPositive()
  price: number;
}
