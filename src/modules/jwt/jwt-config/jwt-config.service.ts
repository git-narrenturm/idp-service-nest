import * as fs from 'fs';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModuleOptions } from '@nestjs/jwt';

@Injectable()
export class JwtConfigService {
  private readonly logger = new Logger(JwtConfigService.name);

  private privateKey: string;
  private publicKey: string;
  private keyId: string;

  constructor(private readonly config: ConfigService) {}

  async loadJwtKeys(): Promise<JwtModuleOptions> {
    const publicKeyPath = this.config.get('JWT_PUBLIC_KEY_PATH');
    const privateKeyPath = this.config.get('JWT_PRIVATE_KEY_PATH');
    const encoding = 'utf8';

    const publicKey = fs.readFileSync(publicKeyPath, encoding);
    if (!publicKey) {
      throw new Error('Public key not loaded');
    }
    const privateKey = fs.readFileSync(privateKeyPath, encoding);
    if (!privateKey) {
      throw new Error('Private key not loaded');
    }
    this.logger.log('RSA keys successfully loaded');
    return {
      publicKey,
      privateKey,
      signOptions: {
        algorithm: 'RS256',
        expiresIn: `${this.config.get('ACCESS_TOKEN_EXP') || 900}s`,
      },
    };
  }
}
