import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ScopeService } from './scope.service';
import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger';
import {
  GetScopesRequestDto,
  GetScopesResponseDto,
} from './dto/get-scopes.dto';
import { CreateScopeDto } from './dto/create-scope.dto';
import { ScopeDto } from './dto/scope.dto';
import { ApiIdParam } from '@shared/decorators/api-param.decorator';
import { ApiBadRequest } from '@shared/decorators/api-bad-request.decorator';
import { ApiNotFound } from '@shared/decorators/api-not-found.decorator';
import { UpdateScopeDto } from './dto/update-scope.dto';
import { Public } from '@shared/decorators/public.decorator';

// @ApiBearerAuth('JWT')
// @Roles('admin')
@Public()
@ApiTags('Administration panel')
@Controller('admin/scope')
export class ScopeController {
  constructor(private service: ScopeService) {}

  // @Roles('admin')
  @Get()
  @ApiResponse({
    status: 200,
    description: 'Список области видимости',
    type: GetScopesResponseDto,
  })
  async getScopes(
    @Query() dto: GetScopesRequestDto,
  ): Promise<GetScopesResponseDto> {
    return this.service.findAll(dto);
  }

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Создание новой области видимости',
    type: ScopeDto,
  })
  @ApiBadRequest('Scope with name [profile:view] already exists')
  async createScope(@Body() dto: CreateScopeDto) {
    return this.service.create(dto);
  }

  @Get(':id')
  @ApiIdParam()
  @ApiResponse({ status: 200, description: '', type: ScopeDto })
  @ApiNotFound('Scope not found')
  async getScope(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiIdParam()
  @ApiResponse({
    status: 200,
    description: 'Обновление области видимости',
    type: ScopeDto,
  })
  @ApiBadRequest('Scope with name [profile:view] already exists')
  @ApiNotFound('Scope not found')
  async updateScope(@Param('id') id: string, @Body() dto: UpdateScopeDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @ApiIdParam()
  @ApiResponse({ status: 204 })
  @ApiNotFound('Scope not found')
  async deleteScope(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
