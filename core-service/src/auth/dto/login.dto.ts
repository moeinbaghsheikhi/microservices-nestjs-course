import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

// DTO ورود کاربر
export class LoginDto {
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @MinLength(6)
  password: string;
}

