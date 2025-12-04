export const ISSUER = process.env.ISSUER || 'http://localhost:3000';
export const ACCESS_TOKEN_EXP = Number(process.env.ACCESS_TOKEN_EXP || 900);
export const REFRESH_TOKEN_TTL = Number(
  process.env.REFRESH_TOKEN_TTL || 2592000,
);
