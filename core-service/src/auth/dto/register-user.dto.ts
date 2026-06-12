import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

// DTO ثبت‌نام کاربر جدید
export class RegisterUserDto {
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @MinLength(3)
  fullName: string;

  @IsNotEmpty()
  @MinLength(6)
  password: string;
}

