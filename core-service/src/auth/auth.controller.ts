import { Controller } from '@nestjs/common';
import {
  MessagePattern,
  Payload,
  RpcException,
} from '@nestjs/microservices';
import { ValidationPipe } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDto } from './dto/register-user.dto';
import { LoginDto } from './dto/login.dto';

// این کنترلر هیچ HTTP مسیری ندارد و فقط MessagePattern ها را مدیریت می‌کند.
// API Gateway از طریق TCP و با cmd های مشخص شده با این میکروسرویس صحبت می‌کند.
@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // use-case: ثبت‌نام کاربر جدید
  // جریان معماری: API Gateway → (TCP, cmd=auth_register) → Core Service
  @MessagePattern({ cmd: 'auth_register' })
  async register(
    @Payload()
    dto: RegisterUserDto,
  ) {
    try {
      return await this.authService.register(dto);
    } catch (error) {
      // برای سادگی، همه خطاها را به RpcException تبدیل می‌کنیم
      if (error instanceof RpcException) {
        throw error;
      }
      throw new RpcException(error.message ?? 'Registration failed');
    }
  }

  // use-case: ورود کاربر و دریافت JWT
  // جریان معماری: API Gateway → (TCP, cmd=auth_login) → Core Service
  @MessagePattern({ cmd: 'auth_login' })
  async login(
    @Payload()
    dto: LoginDto,
  ) {
    try {
      return await this.authService.login(dto);
    } catch (error) {
      if (error instanceof RpcException) {
        throw error;
      }
      throw new RpcException(error.message ?? 'Login failed');
    }
  }

  // اعتبارسنجی توکن JWT: Gateway توکن را از هدر می‌گیرد و اینجا فقط verify می‌شود.
  @MessagePattern({ cmd: 'auth_validate_token' })
  async validateToken(@Payload() payload: { token: string }) {
    try {
      if (!payload?.token || typeof payload.token !== 'string') {
        throw new RpcException({ message: 'Token is required', code: 401 });
      }
      return await this.authService.validateToken(payload.token);
    } catch (error) {
      if (error instanceof RpcException) {
        throw error;
      }
      throw new RpcException({ message: 'Invalid or expired token', code: 401 });
    }
  }
}

