import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CreateScopeDto {
  @ApiProperty({
    name: 'name',
    required: true,
    description: 'Название области видимости',
    type: String,
    example: 'profile:view',
  })
  @IsString()
  name: string;
}
