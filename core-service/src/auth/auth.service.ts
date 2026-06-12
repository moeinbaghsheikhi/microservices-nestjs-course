import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../users/entities/user.entity';
import { Wallet } from '../wallet/entities/wallet.entity';
import { RegisterUserDto } from './dto/register-user.dto';
import { LoginDto } from './dto/login.dto';
import { RpcException } from '@nestjs/microservices';

// Service مربوط به منطق ثبت‌نام، ورود و JWT
@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Wallet)
    private readonly walletRepository: Repository<Wallet>,
    private readonly jwtService: JwtService,
  ) {}

  // ثبت‌نام کاربر جدید + ساخت کیف پول با موجودی صفر
  async register(dto: RegisterUserDto) {
    const existing = await this.userRepository.findOne({
      where: { email: dto.email },
    });
    console.log('here')
    if (existing) {
      // در معماری microservice خطا را با RpcException برمی‌گردانیم
      throw new RpcException('Email is already registered');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);

    const user = this.userRepository.create({
      email: dto.email,
      fullName: dto.fullName,
      passwordHash,
    });

    const savedUser = await this.userRepository.save(user);

    const wallet = this.walletRepository.create({
      user: savedUser,
      balance: 0,
    });
    await this.walletRepository.save(wallet);

    // اطلاعات safe بدون passwordHash
    return {
      id: savedUser.id,
      email: savedUser.email,
      fullName: savedUser.fullName,
    };
  }

  // ورود کاربر و برگرداندن JWT
  async login(dto: LoginDto) {
    const user = await this.userRepository.findOne({
      where: { email: dto.email },
    });

    if (!user) {
      throw new RpcException({ message: 'Invalid email or password', status: 401 });
    }

    const isPasswordValid = await bcrypt.compare(
      dto.password,
      user.passwordHash,
    );

    if (!isPasswordValid) {
      throw new RpcException('Invalid email or password');
    }

    const payload = { sub: user.id, email: user.email };
    const accessToken = await this.jwtService.signAsync(payload);

    return { accessToken };
  }

  /**
   * اعتبارسنجی توکن JWT برای استفاده در API Gateway.
   * Gateway توکن را می‌فرستد و اینجا با همان secret و config لاگین، verify می‌شود.
   * خروجی: { userId, email } تا Gateway نیازی به دانستن نام فیلد sub نداشته باشد.
   */
  async validateToken(token: string): Promise<{ userId: number; email?: string }> {
    try {
      const payload = await this.jwtService.verifyAsync<{ sub: number; email?: string }>(token);
      return {
        userId: payload.sub,
        email: payload.email,
      };
    } catch {
      // توکن منقضی، دست‌کاری شده یا نامعتبر
      throw new RpcException({ message: 'Invalid or expired token', code: 401 });
    }
  }
}

