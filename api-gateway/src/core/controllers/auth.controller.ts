import { Body, Controller, Post } from '@nestjs/common';
import { CoreService } from '../core.service';
import { RegisterUserDto } from '../dto/register-user.dto';
import { LoginDto } from '../dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly coreService: CoreService) {}

  /**
   * ثبت‌نام کاربر جدید
   * این متد صرفاً درخواست را به Core Microservice فوروارد می‌کند.
   */
  @Post('register')
  register(@Body() dto: RegisterUserDto) {
    // pattern سمت Core: auth_register
    return this.coreService.send('auth_register', dto);
  }

  /**
   * لاگین کاربر و دریافت JWT از Core Service
   */
  @Post('login')
  login(@Body() dto: LoginDto) {
    // pattern سمت Core: auth_login
    return this.coreService.send('auth_login', dto);
  }
}

