import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OAuthClient } from '@entities/oauth-client.entity';
import { OAuthClientService } from 'src/modules/oauth-clients/oauth-client.service';
import { Scope } from '@entities/scope.entity';

@Module({
  imports: [TypeOrmModule.forFeature([OAuthClient, Scope])],
  providers: [OAuthClientService],
  exports: [OAuthClientService],
})
export class OAuthClientModule {}
