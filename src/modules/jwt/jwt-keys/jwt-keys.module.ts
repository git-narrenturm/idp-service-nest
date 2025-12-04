import { Global, Module } from '@nestjs/common';
import { JwtConfigModule } from 'src/modules/jwt/jwt-config/jwt-config.module';
import { JwtKeysProviders } from './jwt-keys.providers';

@Global()
@Module({
  imports: [JwtConfigModule],
  providers: [...JwtKeysProviders],
  exports: [...JwtKeysProviders],
})
export class JwtKeysModule {}
