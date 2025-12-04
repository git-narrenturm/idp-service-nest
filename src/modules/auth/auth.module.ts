import { Global, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from 'src/modules/jwt/jwt.strategy';
import { JwtConfigModule } from 'src/modules/jwt/jwt-config/jwt-config.module';
import { JwtConfigService } from 'src/modules/jwt/jwt-config/jwt-config.service';
import { AuthController } from '@auth/auth.controller';
import { AuthService } from '@auth/auth.service';
import { UsersModule } from '@users/user.module';
import { TokenModule } from '@tokens/token.module';
import { OAuthClientModule } from '@oauth-clients/oauth-client.module';
import { AuthGuardsModule } from '@auth/auth-guards.module';
import { ScopeModule } from '@scopes/scope.module';
import { ScopeController } from '@scopes/scope.controller';
import { RoleContoller } from '@roles/role.controller';
import { RoleModule } from '@roles/role.module';
import { OAuthClientController } from '@oauth-clients/oauth-client.contoller';
import { JwtKeysModule } from '../jwt/jwt-keys/jwt-keys.module';
import { OAuthCodeModule } from '../oauth-codes/oauth-code.module';

@Global()
@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtConfigModule,
    AuthGuardsModule,
    // JwtModule.registerAsync({
    //   imports: [JwtConfigModule],
    //   inject: [JwtConfigService],
    //   useFactory: async (jwtConfig: JwtConfigService) => {
    //     const { privateKey, publicKey, signOptions } =
    //       await jwtConfig.loadJwtKeys();
    //     return {
    //       privateKey,
    //       publicKey,
    //       signOptions,
    //     };
    //   },
    // }),
    JwtModule,
    UsersModule,
    TokenModule,
    OAuthClientModule,
    ScopeModule,
    RoleModule,
    JwtKeysModule,
    OAuthCodeModule,
  ],
  providers: [JwtStrategy, AuthService],
  exports: [JwtStrategy, AuthService, JwtModule],
  controllers: [
    AuthController,
    ScopeController,
    RoleContoller,
    OAuthClientController,
  ],
})
export class AuthModule {}
