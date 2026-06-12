import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';

/** یک آیتم در سفارش: شناسه منو + تعداد */
export class OrderItemInputDto {
  @IsNumber()
  menuItemId: number;

  @IsInt()
  @Min(1)
  quantity: number;
}

/** DTO ثبت سفارش — قیمت از منو محاسبه می‌شود، نه از کاربر */
export class CreateOrderDto {
  @IsNumber()
  userId: number;

  @IsNumber()
  restaurantId: number;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => OrderItemInputDto)
  items: OrderItemInputDto[];

  @IsNotEmpty()
  @IsString()
  deliveryAddress: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
