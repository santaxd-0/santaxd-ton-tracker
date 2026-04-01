import { OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Column } from 'typeorm';
import { Entity } from 'typeorm';
import { CreateDateColumn } from 'typeorm';
import { UserWalletEntity } from './user-wallet.entity';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  username: string;

  @CreateDateColumn()
  dateJoined: Date;

  @OneToMany(() => UserWalletEntity, (wallet) => wallet.user)
  wallet: UserWalletEntity;
}
