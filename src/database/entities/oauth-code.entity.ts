import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('oauth_codes')
export class OAuthCode {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  code: string;

  @Column()
  clientId: string;

  @Column()
  userId: string;

  @Column({ nullable: true })
  codeChallenge: string;

  @Column({ nullable: true })
  codeChallengeMethod: string; // 'S256' | 'plain'

  @Column('text', { array: true })
  scopes: string[];

  @Column()
  redirectUri: string;

  @Column({ type: 'timestamptz' })
  expiresAt: Date;

  @Column({ default: false })
  consumed: boolean;
}
