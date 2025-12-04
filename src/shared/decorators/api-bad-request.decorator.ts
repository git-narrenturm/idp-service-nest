import { ApiResponse } from '@nestjs/swagger';
import { ExceptionResponseDto } from '@shared/dto/exception-response.dto';

export function ApiBadRequest(message: string) {
  return ApiResponse({
    status: 400,
    description: 'Bad Request',
    type: ExceptionResponseDto,
    example: {
      message,
      error: 'Bad Request',
      statusCode: 400,
    },
  });
}
