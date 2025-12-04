import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsIn, IsOptional, IsString } from 'class-validator';

export class TokenRequestDto {
  @ApiProperty({
    enum: [
      'password',
      'client_credentials',
      'refresh_token',
      'authorization_code',
    ],
    example: 'password',
  })
  @IsString()
  @IsEnum([
    'password',
    'client_credentials',
    'refresh_token',
    'authorization_code',
  ])
  @IsIn([
    'password',
    'client_credentials',
    'refresh_token',
    'authorization_code',
  ])
  grant_type: string;

  @ApiPropertyOptional({ example: 'admin@test.test' })
  @IsOptional()
  @IsString()
  username?: string;

  @ApiPropertyOptional({ example: 'samplePassword123!@#' })
  @IsOptional()
  @IsString()
  password?: string;

  @ApiPropertyOptional({ example: 'demo-app-client-id' })
  @IsOptional()
  @IsString()
  client_id?: string;

  @ApiPropertyOptional({ example: 'demo-app-secret' })
  @IsOptional()
  @IsString()
  client_secret?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  refresh_token?: string;

  @IsOptional()
  redirect_url?: string;

  @IsOptional()
  code?: string;

  @IsOptional()
  code_verifier?: string;
}
