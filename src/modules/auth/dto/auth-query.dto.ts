import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class AuthQueryDto {
  @ApiProperty()
  @IsString()
  response_type: 'code';

  @ApiProperty()
  @IsString()
  client_id: string;

  @ApiProperty()
  @IsString()
  redirect_uri: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  scope?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  state?: string;

  // PKCE
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  code_challenge?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  code_challenge_method?: 'S256' | 'plain';
}
