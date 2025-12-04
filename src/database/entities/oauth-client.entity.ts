import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { Scope } from './scope.entity';
import { Exclude } from 'class-transformer';

/**
 * Сущность приложения
 */
@Entity({ name: 'oauth_client', schema: 'public' })
export class OAuthClient {
  // Уникальный идентификатор OAuth-клиента (генерируется автоматически)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // Идентификатор клиента, по которому клиент проходит аутентификацию в IDP
  @Column({ unique: true })
  clientId: string;

  // Хэш client_secret — хранится только в зашифрованном виде для безопасности
  @Exclude()
  @Column()
  clientSecretHash: string;

  @Column()
  name: string;

  @Column({ default: false })
  isPublic: boolean; // для PKCE

  @Column('text', { array: true, default: '{}' })
  redirectUris: string[];

  // Дата создания клиента — автоматически заполняется
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Связь с scopes
  @ManyToMany(() => Scope, (scope) => scope.clients, { eager: true })
  @JoinTable({
    name: 'oauth_client_scopes',
    joinColumn: { name: 'client_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'scope_id', referencedColumnName: 'id' },
  })
  scopes: Scope[];
}
