import { ApiProperty } from '@nestjs/swagger';
import { ScopeDto } from './scope.dto';
import { ListResponseDto } from '@shared/dto/list-response.dto';
import { ListRequestDto } from '@shared/dto/list-request.dto';

export class GetScopesRequestDto extends ListRequestDto<ScopeDto> {}

export class GetScopesResponseDto extends ListResponseDto<ScopeDto> {
  @ApiProperty({ type: [ScopeDto] })
  declare items: ScopeDto[];
}
