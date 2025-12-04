import * as crypto from 'crypto';
import { OAuthCode } from '@entities/oauth-code.entity';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class OAuthCodeService {
  constructor(
    @InjectRepository(OAuthCode)
    private repo: Repository<OAuthCode>,
  ) {}

  async createAuthCode(data: {
    clientId: string;
    userId: string;
    redirectUri: string;
    codeChallenge?: string;
    codeChallengeMethod?: string;
  }) {
    const code = this.repo.create({
      ...data,
      code: crypto.randomUUID(),
      expiresAt: new Date(Date.now() + 60_000), // 60 sec
    });

    return this.repo.save(code);
  }

  async consume(codeStr: string) {
    const code = await this.repo.findOne({ where: { code: codeStr } });

    if (!code || code.expiresAt < new Date()) {
      throw new UnauthorizedException('Invalid or expired code');
    }

    await this.repo.delete({ id: code.id });

    return code;
  }

  getVerifier(verifier: string, method: string) {
    if (method === 'S256') {
      return crypto.createHash('sha256').update(verifier).digest('base64url');
    }
    return verifier;
  }
}
