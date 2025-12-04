import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { databaseConfig } from '@database/database.config';
import { OAuthClient } from '@entities/oauth-client.entity';
import { RefreshToken } from '@entities/refresh-token.entity';
import { User } from '@entities/user.entity';

@Module({
  imports: [
    ConfigModule,
    TypeOrmModule.forRootAsync(databaseConfig),
    TypeOrmModule.forFeature([OAuthClient, RefreshToken, User]),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
