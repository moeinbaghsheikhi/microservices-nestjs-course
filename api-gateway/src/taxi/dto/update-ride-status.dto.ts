import { IsEnum, IsNumber, IsPositive, IsString, IsNotEmpty } from 'class-validator';

export enum TaxiRideStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
}

/**
 * DTO تغییر وضعیت سفر.
 * برای سادگی آموزشی: وقتی status=COMPLETED است، userId و price برای برداشت از کیف‌پول از body گرفته می‌شوند.
 */
export class UpdateRideStatusDto {
  @IsEnum(TaxiRideStatus, {
    message: 'وضعیت باید یکی از مقادیر PENDING یا COMPLETED باشد',
  })
  status: TaxiRideStatus;

  @IsString()
  @IsNotEmpty()
  userId: string;

  @IsNumber()
  @IsPositive()
  price: number;
}

