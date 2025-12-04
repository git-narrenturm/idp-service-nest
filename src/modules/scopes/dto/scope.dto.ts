import { ApiProperty } from '@nestjs/swagger';

export class ScopeDto {
  @ApiProperty({
    description: 'Уникальный идентификатор области видимости',
    example: 'da602c87-bb28-4c4f-b6e3-555517681baa',
  })
  id: string;

  @ApiProperty({ description: 'Название', example: 'profile:view' })
  name: string;

  @ApiProperty({
    description: 'Дата создания',
    example: '2025-01-01T00:00:00.000Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Дата обновления',
    example: '2025-01-01T00:00:00.000Z',
  })
  updatedAt: Date;
}
