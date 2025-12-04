import { ApiProperty } from '@nestjs/swagger';
import { ScopeDto } from 'src/modules/scopes/dto/scope.dto';

export class RoleDto {
  @ApiProperty({
    description: 'Уникальный идентификатор роли',
    example: '13b53ed3-ef92-419f-8591-f66caf858bb6',
  })
  id: string;

  @ApiProperty({ description: 'Название роли', example: 'user' })
  name: string;

  @ApiProperty({ description: 'Scopes роли', type: () => [ScopeDto] })
  scopes: ScopeDto[];
}
