import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RpcException } from '@nestjs/microservices';
import { User } from './entities/user.entity';
import { WalletService } from '../wallet/wallet.service';
import { CreateUserWithWalletDto } from './dto/create-user-with-wallet.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly walletService: WalletService,
  ) {}

  async findById(id: number) {
    const user = await this.userRepository.findOne({ where: { id } });

    if (!user) {
      throw new RpcException('User not found');
    }

    return user;
  }

  async findAll() {
    const users = await this.userRepository.find();
    return users;
  }

  async getUserWithWallet(id: number) {
    const user = await this.userRepository.findOne({ where: { id }, relations: ['wallet'] });
    if (!user) {
      throw new RpcException('user not found');
    }
    return user;
  }

  async createUserWithWallet(dto: CreateUserWithWalletDto) {
    const existing = await this.userRepository.findOne({ where: { email: dto.email } });
    if (existing) {
      throw new RpcException('Email is already registered');
    }
    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = this.userRepository.create({ ...dto, passwordHash });
    const savedUser = await this.userRepository.save(user);
    // const wallet = await this.walletService.createWallet(savedUser.id);
    return { user: savedUser };
  }
}

