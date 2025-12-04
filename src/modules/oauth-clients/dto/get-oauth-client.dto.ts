import { ApiProperty } from '@nestjs/swagger';
import { ListResponseDto } from '@shared/dto/list-response.dto';
import { ListRequestDto } from '@shared/dto/list-request.dto';
import { OAuthClientDto } from './oauth-client.dto';

export class GetOAuthClientRequestDto extends ListRequestDto<OAuthClientDto> {}

export class GetOAuthClientResponseDto extends ListResponseDto<OAuthClientDto> {
  @ApiProperty({ type: [OAuthClientDto] })
  declare items: OAuthClientDto[];
}
