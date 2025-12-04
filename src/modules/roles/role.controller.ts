import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { Public } from '@shared/decorators/public.decorator';
import { CreateRoleDto } from './dto/create-role.dto';
import { RoleService } from './role.service';
import { RoleDto } from './dto/role.dto';
import { GetRolesRequestDto, GetRolesResponseDto } from './dto/get-roles.dto';
import { ApiIdParam } from '@shared/decorators/api-param.decorator';
import { UpdateRoleDto } from './dto/update-role.dto';
import { ApiBadRequest } from '@shared/decorators/api-bad-request.decorator';
import { ApiNotFound } from '@shared/decorators/api-not-found.decorator';
import { ScopeDto } from '../scopes/dto/scope.dto';

@Public()
@ApiTags('Administration panel')
@Controller('admin/role')
export class RoleContoller {
  constructor(private service: RoleService) {}

  @Get()
  @HttpCode(200)
  @ApiResponse({
    status: 200,
    description: 'Список ролей',
    type: GetRolesResponseDto,
  })
  async getRoles(
    @Query() dto: GetRolesRequestDto,
  ): Promise<GetRolesResponseDto> {
    return this.service.findAll(dto);
  }

  @Post()
  @HttpCode(201)
  @ApiResponse({
    status: 201,
    description: 'Создание новой роли',
    type: RoleDto,
  })
  @ApiBadRequest('Role with name [user] already exists')
  async createRole(@Body() dto: CreateRoleDto): Promise<RoleDto> {
    return this.service.create(dto);
  }

  @Get(':id')
  @HttpCode(200)
  @ApiIdParam()
  @ApiResponse({ status: 200, description: '', type: RoleDto })
  @ApiNotFound('Role not found')
  async getRole(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @HttpCode(200)
  @ApiIdParam()
  @ApiResponse({ status: 200, description: '', type: RoleDto })
  @ApiNotFound('Role not found')
  async updateRole(@Param('id') id: string, dto: UpdateRoleDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiIdParam()
  @ApiResponse({ status: 204 })
  @ApiNotFound('Role not found')
  async deleteScope(@Param('id') id: string) {
    return this.service.delete(id);
  }

  @Get(':id/scope')
  @HttpCode(200)
  @ApiIdParam()
  @ApiResponse({ status: 200, description: '', type: [ScopeDto] })
  @ApiNotFound('Client not found')
  async getScopes(@Param('id') id: string): Promise<ScopeDto[]> {
    return await this.service.getScopes(id);
  }

  // @Post(':id/scope')
  // @HttpCode(201)
  // @ApiIdParam()
  // @ApiResponse({ status: 201, description: '', type: [ScopeDto] })
  // @ApiNotFound('Client not found')
  // addScopes(@Param('id') id: string, @Body('scopes') body: ScopeDto) {
  //   return this.service.addScopes(id, body.scopes);
  // }

  // @Patch(':id/scope')
  // @HttpCode(200)
  // @ApiIdParam()
  // @ApiResponse({ status: 200, type: [ScopeDto] })
  // @ApiNotFound('Client not found')
  // updateScopes(@Param('id') id: string, @Body() body: ScopeDto) {
  //   return this.service.updateScopes(id, body.scopes);
  // }

  // @Delete(':id/scope')
  // @HttpCode(200)
  // @ApiIdParam()
  // @ApiResponse({ status: 200, type: [ScopeDto] })
  // @ApiNotFound('Client not found')
  // deleteScopes(@Param('id') id: string, @Body() body: ScopeDto) {
  //   return this.service.deleteScopes(id, body.scopes);
  // }
}
