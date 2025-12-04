import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { Role } from './role.entity';
import { Scope } from './scope.entity';
import { Exclude } from 'class-transformer';

/**
 * Сущность пользователя
 */
@Entity({ name: 'user', schema: 'public' })
export class User {
  // Уникальный идентификатор пользователя (первичный ключ UUID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // Email пользователя. Используется как логин и должен быть уникальным
  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  name: string;

  // Хэш пароля пользователя. В базе хранится только зашифрованный пароль
  @Exclude()
  @Column()
  passwordHash: string;

  // Дата создания сущности — автоматически проставляется при создании записи
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Связь с ролями
  // Роль пользователя — определяет уровень доступа (например: admin, user)
  @ManyToMany(() => Role, (role) => role.users, { eager: true })
  @JoinTable({
    name: 'user_roles',
    joinColumn: { name: 'user_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'role_id', referencedColumnName: 'id' },
  })
  roles: Role[];

  // Связь с scopes
  @ManyToMany(() => Scope, (scope) => scope.users, { eager: true })
  @JoinTable({
    name: 'user_scopes',
    joinColumn: { name: 'user_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'scope_id', referencedColumnName: 'id' },
  })
  scopes: Scope[];
}
