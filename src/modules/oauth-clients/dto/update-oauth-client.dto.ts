import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsString, IsUUID } from 'class-validator';

export class UpdateOAuthClientDto {
  @ApiProperty({ required: false })
  clientSecret?: string;

  @ApiProperty({ required: false })
  name?: string;

  @ApiProperty({ type: String, isArray: true, required: false })
  scopes?: string[];
}
