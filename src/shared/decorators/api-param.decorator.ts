import { applyDecorators } from '@nestjs/common';
import { ApiBody, ApiParam, ApiProperty } from '@nestjs/swagger';

export function ApiIdParam(
  description = 'Уникальный идентификатор',
  example = '1dca5b9d-0936-4be4-a171-a1f352dd199d',
) {
  return applyDecorators(ApiParam({ name: 'id', description, example }));
}
