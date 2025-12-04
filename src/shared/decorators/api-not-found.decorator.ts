import { ApiResponse } from '@nestjs/swagger';
import { ExceptionResponseDto } from '@shared/dto/exception-response.dto';

export function ApiNotFound(message: string) {
  return ApiResponse({
    status: 404,
    description: 'Not found',
    type: ExceptionResponseDto,
    example: {
      message,
      error: 'Not found',
      statusCode: 404,
    },
  });
}
