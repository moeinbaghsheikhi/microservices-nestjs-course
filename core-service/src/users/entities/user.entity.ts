import {
  Column,
  CreateDateColumn,
  Entity,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Wallet } from '../../wallet/entities/wallet.entity';

// User entity: اطلاعات پایه کاربر
@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  fullName: string;

  // پسورد هش‌شده با bcrypt
  @Column()
  passwordHash: string;

  @CreateDateColumn()
  createdAt: Date;

  // ارتباط یک‌به‌یک با Wallet
  @OneToOne(() => Wallet, (wallet) => wallet.user)
  wallet: Wallet;
}

