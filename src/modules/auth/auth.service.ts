import * as crypto from 'crypto';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { UserService } from '../users/user.service';
import { OAuthClientService } from '../oauth-clients/oauth-client.service';
import { TokenService } from '../tokens/token.service';
import { TokenRequestDto } from './dto/token-request.dto';
import { OAuthCodeService } from '../oauth-codes/oauth-code.service';
import { User } from '@entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private users: UserService,
    private clients: OAuthClientService,
    private tokens: TokenService,
    private codes: OAuthCodeService,
  ) {}

  private async validateClient(clientId: string) {
    const client = await this.clients.findByClientId(clientId);
    if (!client) {
      throw new UnauthorizedException('Invalid client');
    }
    return client;
  }

  private async validateUser(username: string, password: string) {
    const user = await this.users.findByUsername(username);
    if (!user) {
      throw new UnauthorizedException('Invalid username or password');
    }

    const isValid = await this.users.verifyPassword(
      password,
      user.passwordHash,
    );

    if (!isValid) {
      throw new UnauthorizedException('Invalid username or password');
    }

    return user;
  }

  private async handlePasswordGrant(dto: TokenRequestDto) {
    const { username, password, client_id: clientId } = dto;

    if (!username || !password) {
      throw new BadRequestException('Missing username or password');
    }

    if (!clientId) {
      throw new BadRequestException('Missing client_id');
    }

    const client = await this.validateClient(clientId);
    const user = await this.validateUser(username, password);

    const tokens = await this.tokens.issueTokens({
      sub: user.id,
      clientId: client.clientId,
      scopes: user.scopes.map((s) => s.name),
    });

    return {
      access_token: tokens.accessToken,
      refresh_token: tokens.refreshToken,
      expires_in: tokens.expiresIn,
      token_type: tokens.tokenType,
    };
  }

  private async handleClientCredentialsGrant(dto: TokenRequestDto) {
    const { client_id: clientId, client_secret: clientSecret } = dto;

    if (!clientId || !clientSecret) {
      throw new BadRequestException('Missing client_id or client_secret');
    }

    const client = await this.validateClient(clientId);

    const isValid = await this.users.verifyPassword(
      clientSecret,
      client.clientSecretHash,
    );

    if (!isValid) {
      throw new UnauthorizedException('Invalid client_id or client_secret');
    }

    const tokens = await this.tokens.issueTokens({
      sub: client.clientId,
      clientId: client.clientId,
      scopes: client.scopes.map((s) => s.name),
    });

    return {
      access_token: tokens.accessToken,
      refresh_token: tokens.refreshToken,
      expires_in: tokens.expiresIn,
      token_type: tokens.tokenType,
    };
  }

  private async handleRefreshTokenGrant(dto: TokenRequestDto) {
    const { refresh_token: refreshToken, client_id: clientId } = dto;

    if (!refreshToken) {
      throw new BadRequestException('Missing refresh_token');
    }

    const payload = await this.tokens.verifyRefreshToken(refreshToken);

    if (clientId && payload.clientId !== clientId) {
      throw new UnauthorizedException('Invalid client_id for refresh_token');
    }

    const tokens = await this.tokens.issueTokens({
      sub: payload.sub,
      clientId: payload.clientId,
      scopes: payload.scopes,
    });

    return {
      access_token: tokens.accessToken,
      refresh_token: tokens.refreshToken,
      expires_in: tokens.expiresIn,
      token_type: tokens.tokenType,
    };
  }

  private async authorizationCodeGrant(dto: TokenRequestDto) {
    const { code, code_verifier: codeVerifier } = dto;

    if (!code || !codeVerifier) {
      throw new BadRequestException('Invalid code or code_verifier');
    }

    const { clientId, userId, codeChallenge } = await this.codes.consume(code);

    // PKCE
    if (codeChallenge) {
      const hashed = this.codes.getVerifier(codeVerifier, codeChallenge);
      if (hashed !== codeChallenge) {
        throw new UnauthorizedException('Invalid code_verifier');
      }
    }

    return this.tokens.issueTokens({
      sub: userId,
      clientId,
      scopes: await this.collectUserScopesById(userId),
    });
  }

  private async collectUserScopes(user: User): Promise<string[]> {
    const scopes = new Set<string>();

    user.roles.forEach((role) => {
      role.scopes.forEach((scope) => scopes.add(scope.name));
    });

    return [...scopes];
  }

  private async collectUserScopesById(id: string): Promise<string[]> {
    const user = await this.users.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return this.collectUserScopes(user);
  }

  async generateToken(dto: TokenRequestDto) {
    const { grant_type: grant } = dto;

    switch (grant) {
      case 'password':
        return this.handlePasswordGrant(dto);

      case 'client_credentials':
        return this.handleClientCredentialsGrant(dto);

      case 'refresh_token':
        return this.handleRefreshTokenGrant(dto);

      case 'authorization_code':
        return this.authorizationCodeGrant(dto);
      default:
        throw new BadRequestException(`Unsupported grant_type: ${grant}`);
    }
  }
}
