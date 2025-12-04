import { ApiProperty } from '@nestjs/swagger';
import { IsArray, ArrayNotEmpty, IsString } from 'class-validator';

export class OAuthClientScopesDto {
  @ApiProperty({
    description: 'Массив scopes',
    example: ['profile:view', 'profile:edit'],
    type: String,
    isArray: true,
  })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  scopes: string[];
}
