import { JwtConfigService } from 'src/modules/jwt/jwt-config/jwt-config.service';

export const JwtKeysProviders = [
  {
    provide: 'JWT_KEYS',
    inject: [JwtConfigService],
    useFactory: async (jwtConfig: JwtConfigService) => {
      const keys = await jwtConfig.loadJwtKeys();
      return {
        publicKey: keys.publicKey,
        privateKey: keys.privateKey,
      };
    },
  },
  {
    provide: 'PUBLIC_KEY',
    inject: ['JWT_KEYS'],
    useFactory: (keys: { publicKey: string; privateKey: string }) =>
      keys.publicKey,
  },
  {
    provide: 'PRIVATE_KEY',
    inject: ['JWT_KEYS'],
    useFactory: (keys: { publicKey: string; privateKey: string }) =>
      keys.privateKey,
  },
];
