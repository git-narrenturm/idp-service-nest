import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Min } from 'class-validator';

export class ListRequestDto<T> {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @ApiPropertyOptional({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Количество элементов на странице',
    default: 20,
  })
  limit?: number = 20;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @ApiPropertyOptional({
    name: 'page',
    required: false,
    type: Number,
    description: 'Номер страницы',
    default: 1,
  })
  page?: number = 1;

  @IsOptional()
  @ApiPropertyOptional({
    name: 'orderBy',
    required: false,
    type: String,
    description: 'Сортировка по полю',
    default: 'name',
  })
  orderBy?: string = 'name';

  @IsOptional()
  @ApiPropertyOptional({
    name: 'sort',
    required: false,
    type: String,
    description: 'Направление сортировки',
    default: 'asc',
    enum: ['asc', 'desc'],
  })
  sort?: 'asc' | 'desc' = 'asc';
}
