import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OAuthCode } from '@entities/oauth-code.entity';
import { OAuthCodeService } from './oauth-code.service';

@Module({
  imports: [TypeOrmModule.forFeature([OAuthCode])],
  providers: [OAuthCodeService],
  exports: [OAuthCodeService],
})
export class OAuthCodeModule {}
