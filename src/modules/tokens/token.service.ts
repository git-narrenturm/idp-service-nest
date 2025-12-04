import { Injectable, Inject, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as jwt from 'jsonwebtoken';
import { TokenPayloadDto } from './dto/token-payload.dto';
import { JwtPayload } from 'jsonwebtoken';

@Injectable()
export class TokenService {
  private readonly accessTokenTtl = 60 * 15; // 15 мин
  private readonly refreshTokenTtl = 60 * 60 * 24 * 30; // 30 дней

  constructor(
    @Inject('PRIVATE_KEY') private readonly privateKey: string,
    @Inject('PUBLIC_KEY') private readonly publicKey: string,
  ) {}

  async issueTokens(payload: TokenPayloadDto) {
    const { sub, clientId, scopes } = payload;

    // Подпись access token с PRIVATE_KEY
    const accessToken = jwt.sign(
      { sub, clientId, scopes: scopes.join(' ') },
      this.privateKey,
      { algorithm: 'RS256', expiresIn: this.accessTokenTtl },
    );

    // Подпись refresh token с PRIVATE_KEY
    const refreshToken = jwt.sign(
      { sub, clientId, scopes: scopes.join(' '), type: 'refresh' },
      this.privateKey,
      { algorithm: 'RS256', expiresIn: this.refreshTokenTtl },
    );

    return {
      accessToken,
      refreshToken,
      expiresIn: this.accessTokenTtl,
      tokenType: 'Bearer',
    };
  }

  async verifyRefreshToken(token: string): Promise<TokenPayloadDto> {
    try {
      const decoded = jwt.verify(token, this.publicKey, {
        algorithms: ['RS256'],
      }) as jwt.JwtPayload & {
        sub: string;
        clientId: string;
        scopes?: string;
      };

      return {
        sub: decoded.sub,
        clientId: decoded.clientId,
        scopes: decoded.scopes ? decoded.scopes.split(' ') : [],
      };
    } catch (err) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
  }
}
