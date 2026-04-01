import type { UUID } from 'crypto';
import { Entity, JoinColumn, ManyToOne } from 'typeorm';
import { PrimaryColumn } from 'typeorm';
import { Column } from 'typeorm';
import { UserEntity } from './user.entity';
import { WalletEntity } from './wallet.entity';

@Entity('user-wallet')
export class UserWalletEntity {
  @PrimaryColumn()
  userId: number;

  @PrimaryColumn()
  walletId: UUID;

  @Column('text')
  label: string;

  @ManyToOne(() => UserEntity, (user) => user.wallet)
  user: UserEntity;

  @ManyToOne(() => WalletEntity, (wallet) => wallet.user)
  wallet: WalletEntity;
}
