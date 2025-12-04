import { ApiProperty } from '@nestjs/swagger';

export class ListResponseDto<T> {
  @ApiProperty({ isArray: true })
  items: T[];

  @ApiProperty({ description: 'Общее количество записей', example: 100 })
  total: number;

  @ApiProperty({ description: 'Текущая страница', example: 1 })
  page: number;

  @ApiProperty({ description: 'Количество элементов на странице', example: 20 })
  limit: number;

  @ApiProperty({ description: 'Общее количество страниц', example: 5 })
  pages: number;

  @ApiProperty({ description: 'Признак кэширования', example: false })
  cached: boolean;
}
