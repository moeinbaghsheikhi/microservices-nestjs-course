import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

// Wallet entity: موجودی کیف پول هر کاربر
@Entity('wallets')
export class Wallet {
  @PrimaryGeneratedColumn()
  id: number;

  // هر کیف پول متعلق به یک کاربر است (one-to-one)
  @OneToOne(() => User, (user) => user.wallet, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ type: 'numeric', default: 0 })
  balance: number;

  @UpdateDateColumn()
  updatedAt: Date;
}