import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsString } from 'class-validator';

export class CreateRoleDto {
  @ApiProperty({
    name: 'name',
    required: true,
    description: 'Название роли',
    type: String,
    example: 'user',
  })
  @IsString()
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
