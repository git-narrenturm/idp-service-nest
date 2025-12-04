import {
  Controller,
  UseGuards,
  Get,
  Query,
  Patch,
  Param,
  Body,
  Delete,
  Post,
  HttpCode,
} from '@nestjs/common';
import { UserService } from './user.service';
import { JwtAuthGuard } from '@shared/guards/jwt.guard';
import { ScopesGuard } from '@shared/guards/scopes.guard';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { Public } from '@shared/decorators/public.decorator';
import { GetUsersRequestDto, GetUsersResponseDto } from './dto/get-users.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { UserDto } from './dto/user.dto';
import { ApiIdParam } from '@shared/decorators/api-param.decorator';
import { ApiNotFound } from '@shared/decorators/api-not-found.decorator';
import { UpdateUserDto } from './dto/update-user.dto';

// @ApiBearerAuth('JWT-auth')
@Public()
@ApiTags('Administration panel - Users')
@Controller('admin/user')
@UseGuards(JwtAuthGuard, ScopesGuard)
export class UserController {
  constructor(private service: UserService) {}

  // @Roles('admin')
  // @Scopes('user:read, user:write')
  @Get()
  @ApiResponse({
    status: 200,
    description: 'Список пользователей',
    type: GetUsersResponseDto,
  })
  async findUsers(
    @Query() dto: GetUsersRequestDto,
  ): Promise<GetUsersResponseDto> {
    return this.service.findAll(dto);
  }

  // @Scopes('user:write')
  @Post()
  @HttpCode(201)
  @ApiResponse({
    status: 201,
    description: 'Создание нового пользователя',
    type: UserDto,
  })
  async createUser(@Body() dto: CreateUserDto): Promise<UserDto> {
    return this.service.create(dto);
  }

  @Get(':id')
  @HttpCode(200)
  @ApiIdParam()
  @ApiResponse({ status: 200, description: '', type: UserDto })
  @ApiNotFound('User not found')
  async findUser(@Param('id') id: string) {
    return this.service.findById(id);
  }

  @Patch(':id')
  @HttpCode(200)
  @ApiIdParam()
  @ApiResponse({ status: 200, description: '', type: UserDto })
  @ApiNotFound('User not found')
  async updateUser(@Param('id') id: string, dto: UpdateUserDto) {
    return this.service.update(id, dto);
  }

  // // PATCH /admin/users/:id/roles
  // // @Scopes('user:write')
  // @Patch(':id/roles')
  // async updateRoles(@Param('id') id: string, @Body() dto: UpdateRolesDto) {
  //   return this.users.setRoles(id, dto.roles);
  // }

  // DELETE /admin/users/:id
  // @Scopes('user:write')
  @Delete(':id')
  @HttpCode(204)
  @ApiIdParam()
  @ApiResponse({ status: 204 })
  @ApiNotFound('User not found')
  async deleteUser(@Param('id') id: string) {
    return this.service.remove(id);
  }

  @Get(':id/role')
  @HttpCode(200)
  @ApiIdParam()
  @ApiNotFound('User not found')
  async findUserRoles(@Param('id') id: string) {
    return this.service.findRoles(id);
  }

  @Get(':id/scope')
  @HttpCode(200)
  @ApiIdParam()
  @ApiNotFound('User not found')
  async findScopes(@Param('id') id: string) {
    return this.service.findScopes(id);
  }
}
