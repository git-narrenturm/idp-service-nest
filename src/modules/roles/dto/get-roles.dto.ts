import { ApiProperty } from '@nestjs/swagger';
import { RoleDto } from './role.dto';
import { ListResponseDto } from '@shared/dto/list-response.dto';
import { ListRequestDto } from '@shared/dto/list-request.dto';

export class GetRolesRequestDto extends ListRequestDto<RoleDto> {}

export class GetRolesResponseDto extends ListResponseDto<RoleDto> {
  @ApiProperty({
    type: [RoleDto],
    description: 'Список ролей на текущей странице',
  })
  declare items: RoleDto[];
}
