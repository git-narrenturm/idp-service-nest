import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsEmail, IsString, IsUUID } from 'class-validator';
import { ScopeDto } from 'src/modules/scopes/dto/scope.dto';

export class OAuthClientDto {
  @IsUUID()
  @ApiProperty({
    description: 'Уникальный идентификатор клиентского приложения',
    example: '8e9b302e-ad5f-4c3d-a625-12730cc5dd44',
  })
  id: string;

  @IsString()
  @ApiProperty({ description: '', example: 'demo-app-client-id' })
  clientId: string;

  @IsString()
  @ApiProperty({
    description: 'Название клиентского приложения',
    example: 'Demo Client App',
  })
  name: string;

  @IsArray()
  @IsString({ each: true })
  @ApiProperty({
    description: 'Scopes клиентского приложения',
    type: () => [ScopeDto],
  })
  scopes: ScopeDto[];

  // @ApiProperty({ description: 'Scopes роли', type: () => [ScopeDto] })
  // scopes: ScopeDto[];
}
