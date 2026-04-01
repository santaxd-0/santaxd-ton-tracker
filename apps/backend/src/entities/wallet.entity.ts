import type { UUID } from 'crypto';
import { Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Column } from 'typeorm';
import { UserWalletEntity } from './user-wallet.entity';

@Entity('wallets')
export class WalletEntity {
  @PrimaryGeneratedColumn('uuid')
  id: UUID;

  @Column('text', { unique: true })
  tonAddress: string;

  @Column('boolean', { default: false })
  isMain: boolean;

  @OneToMany(() => UserWalletEntity, (user) => user.wallet)
  user: UserWalletEntity;
}
