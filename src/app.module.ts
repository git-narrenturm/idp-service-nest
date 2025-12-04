import { Module, OnModuleInit } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from '@database/database.module';
import { UsersModule } from '@users/user.module';
import { TokenModule } from '@tokens/token.module';
import { OAuthClientModule } from '@oauth-clients/oauth-client.module';
import { JwtConfigService } from 'src/modules/jwt/jwt-config/jwt-config.service';
import { JwtConfigModule } from 'src/modules/jwt/jwt-config/jwt-config.module';
import { AuthModule } from '@auth/auth.module';
import { ScopeModule } from '@scopes/scope.module';
import { RoleModule } from '@roles/role.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    JwtConfigModule,
    AuthModule,
    UsersModule,
    OAuthClientModule,
    TokenModule,
    ScopeModule,
    RoleModule,
  ],
})
export class AppModule {}

// implements OnModuleInit {
//   constructor(private readonly jwtConfig: JwtConfigService) {}

//   async onModuleInit() {
//     // загружаем RSA ключи до активации стратегий
//     await this.jwtConfig.init();
//   }
// }
