import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Role } from './role.entity';
import { OAuthClient } from './oauth-client.entity';

@Entity({ name: 'scope', schema: 'public' })
export class Scope {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToMany(() => User, (user) => user.scopes)
  users: User[];

  @ManyToMany(() => Role, (role) => role.scopes)
  roles: Role[];

  @ManyToMany(() => OAuthClient, (client) => client.scopes)
  clients: OAuthClient[];
}
