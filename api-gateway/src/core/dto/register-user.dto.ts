import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

// DTO ثبت‌نام کاربر جدید
export class RegisterUserDto {
  @IsEmail({}, { message: 'ایمیل وارد شده معتبر نیست' })
  email: string;

  @IsString()
  @IsNotEmpty({ message: 'نام و نام خانوادگی الزامی است' })
  fullName: string;

  @IsString()
  @MinLength(6, { message: 'رمز عبور باید حداقل ۶ کاراکتر باشد' })
  password: string;
}

