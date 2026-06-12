import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RpcException } from '@nestjs/microservices';
import { Wallet } from './entities/wallet.entity';
import { User } from '../users/entities/user.entity';

// Service منطق تجاری کیف پول (افزایش/کاهش موجودی و خواندن آن)
@Injectable()
export class WalletService {
  constructor(
    @InjectRepository(Wallet)
    private readonly walletRepository: Repository<Wallet>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async createWallet(userId: number) {
    const wallet = this.walletRepository.create({ user: { id: userId }, balance: 0 });
    return this.walletRepository.save(wallet);
  }

  async getBalance(userId: number): Promise<number> {
    const wallet = await this.walletRepository.findOne({
      where: { user: { id: userId } },
      relations: ['user'],
    });

    if (!wallet) {
      // در اینجا به صورت ساده اگر کیف پول پیدا نشد مقدار 0 برمی‌گردانیم
      return 0;
    }

    // TypeORM مقدار numeric را به string برمی‌گرداند؛ اینجا به number تبدیل می‌کنیم
    return Number(wallet.balance);
  }

  async deposit(userId: number, amount: number): Promise<number> {
    let wallet = await this.walletRepository.findOne({
      where: { user: { id: userId } },
      relations: ['user'],
    });

    if (!wallet) {
      const user = await this.userRepository.findOne({ where: { id: userId } });
      if (!user) {
        throw new RpcException('User not found');
      }
      wallet = this.walletRepository.create({
        user,
        balance: 0,
      });
    }

    const currentBalance = Number(wallet.balance);
    wallet.balance = currentBalance + amount;

    const saved = await this.walletRepository.save(wallet);
    return Number(saved.balance);
  }

  async withdraw(userId: number, amount: number): Promise<number> {
    const wallet = await this.walletRepository.findOne({
      where: { user: { id: userId } },
      relations: ['user'],
    });

    if (!wallet) {
      throw new RpcException('Wallet not found');
    }

    const currentBalance = Number(wallet.balance);
    if (currentBalance < amount) {
      // خطای ساده برای موجودی ناکافی
      throw new RpcException('bad request: Insufficient balance');
    }

    wallet.balance = currentBalance - amount;
    const saved = await this.walletRepository.save(wallet);
    return Number(saved.balance);
  }
}

