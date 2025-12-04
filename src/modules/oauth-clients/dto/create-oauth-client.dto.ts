import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsString, IsUUID } from 'class-validator';

export class CreateOAuthClientDto {
  @IsString()
  @ApiProperty({ description: '', example: 'demo-app-client-id' })
  clientId: string;

  @IsString()
  @ApiProperty({ description: '', example: 'demo-app-secret' })
  clientSecret: string;

  @IsString()
  @ApiProperty({ description: '', example: 'Demo App Name' })
  name: string;

  @ApiProperty({
    name: 'scopes',
    required: true,
    description: 'Массив scopes',
    type: Array<String>,
    example: ['profile:view', 'profile:edit'],
  })
  @IsArray()
  @IsString({ each: true })
  scopes: string[];
}
