import {
  Column,
  CreateDateColumn,
  Entity,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Scope } from './scope.entity';

@Entity({ name: 'role', schema: 'public' })
export class Role {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: string; // admin, manager, user

  @ManyToMany(() => User, (user) => user.roles)
  users: User[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Каждый Role может иметь свои default scopes
  @ManyToMany(() => Scope, (scope) => scope.roles, { eager: true })
  @JoinTable({
    name: 'role_scopes',
    joinColumn: { name: 'role_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'scope_id', referencedColumnName: 'id' },
  })
  scopes: Scope[];
}
