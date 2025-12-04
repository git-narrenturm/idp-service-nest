import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsEmail, IsString, IsUUID } from 'class-validator';
import { RoleDto } from 'src/modules/roles/dto/role.dto';
import { ScopeDto } from 'src/modules/scopes/dto/scope.dto';

export class UserDto {
  @IsUUID()
  @ApiProperty({
    description: 'Уникальный идентификатор пользователя',
    example: 'd32aef7f-b126-4f7d-aa97-2bd9efed105b',
  })
  id: string;

  @IsEmail()
  @ApiProperty({ description: 'Email пользователя', example: 'test@test.test' })
  email: string;

  @IsString()
  @ApiProperty({ description: 'Название роли', example: 'Jane Doe' })
  name: string;

  @IsArray()
  @IsString({ each: true })
  @ApiProperty({ description: 'Роли пользователя', type: () => [RoleDto] })
  roles: RoleDto[];

  // @ApiProperty({ description: 'Scopes роли', type: () => [ScopeDto] })
  // scopes: ScopeDto[];
}
