import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
} from 'typeorm';
import { User } from '@entities/user.entity';
import { OAuthClient } from '@entities/oauth-client.entity';

@Entity({ name: 'refresh_token', schema: 'public' })
export class RefreshToken {
  // Уникальный UUID идентификатор refresh-токена
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // Хэш значение refresh токена — сам токен не хранится в базе для безопасности
  @Column()
  tokenHash: string;

  // Пометка, что токен отозван (revoked) и больше не может быть использован
  @Column({ default: false })
  revoked: boolean;

  // Время истечения refresh-токена — после этой даты он недействителен
  @Column({ type: 'timestamptz' })
  expiresAt: Date;

  // Пользователь, которому принадлежит токен — связь многие-к-одному
  @ManyToOne(() => User)
  user: User;

  // Клиент (приложение), которое выдало токен — также связь многие-к-одному
  @ManyToOne(() => OAuthClient)
  client: OAuthClient;
}
