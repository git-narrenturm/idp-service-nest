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
import { OAuthClientService } from './oauth-client.service';
import {
  GetOAuthClientRequestDto,
  GetOAuthClientResponseDto,
} from './dto/get-oauth-client.dto';
import { Public } from '@shared/decorators/public.decorator';
import { ApiIdParam } from '@shared/decorators/api-param.decorator';
import { ApiNotFound } from '@shared/decorators/api-not-found.decorator';
import { OAuthClientDto } from './dto/oauth-client.dto';
import { CreateOAuthClientDto } from './dto/create-oauth-client.dto';
import { ApiBadRequest } from '@shared/decorators/api-bad-request.decorator';
import { UpdateOAuthClientDto } from './dto/update-oauth-client.dto';
import { OAuthClientScopesDto } from './dto/oauth-client-scopes.dto';
import { ScopeDto } from '../scopes/dto/scope.dto';

@Public()
@ApiTags('Administration panel - OAuth Clients')
@Controller('admin/oauth-clients')
export class OAuthClientController {
  constructor(private readonly service: OAuthClientService) {}

  @Get()
  @HttpCode(200)
  @ApiResponse({
    status: 200,
    description: 'Список клиентов (приложений)',
    type: GetOAuthClientResponseDto,
  })
  findAll(
    @Query() dto: GetOAuthClientRequestDto,
  ): Promise<GetOAuthClientResponseDto> {
    return this.service.findAll(dto);
  }

  @Post()
  @HttpCode(201)
  @ApiResponse({
    status: 201,
    description: 'Создание нового клиента (приложения)',
    type: OAuthClientDto,
  })
  @ApiBadRequest('Client app with ID [Demo App Name] already exists')
  create(@Body() dto: CreateOAuthClientDto): Promise<OAuthClientDto> {
    return this.service.create(dto);
  }

  @Get(':id')
  @HttpCode(200)
  @ApiIdParam()
  @ApiResponse({ status: 200, description: '', type: OAuthClientDto })
  @ApiNotFound('Client not found')
  async findOne(@Param('id') id: string): Promise<OAuthClientDto | null> {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @HttpCode(200)
  @ApiIdParam()
  @ApiResponse({ status: 200, description: '', type: OAuthClientDto })
  @ApiNotFound('Client not found')
  async update(@Param('id') id: string, @Body() dto: UpdateOAuthClientDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiIdParam()
  @ApiResponse({ status: 204 })
  @ApiNotFound('Client not found')
  async delete(@Param('id') id: string) {
    return await this.service.delete(id);
  }

  @Get(':id/scope')
  @HttpCode(200)
  @ApiIdParam()
  @ApiResponse({ status: 200, description: '', type: [ScopeDto] })
  @ApiNotFound('Client not found')
  async getScopes(@Param('id') id: string): Promise<ScopeDto[]> {
    return await this.service.getScopes(id);
  }

  @Post(':id/scope')
  @HttpCode(201)
  @ApiIdParam()
  @ApiResponse({ status: 201, description: '', type: [ScopeDto] })
  @ApiNotFound('Client not found')
  addScopes(
    @Param('id') id: string,
    @Body('scopes') body: OAuthClientScopesDto,
  ): Promise<ScopeDto[]> {
    return this.service.addScopes(id, body.scopes);
  }

  @Patch(':id/scope')
  @HttpCode(200)
  @ApiIdParam()
  @ApiResponse({ status: 200, type: [ScopeDto] })
  @ApiNotFound('Client not found')
  updateScopes(
    @Param('id') id: string,
    @Body() body: OAuthClientScopesDto,
  ): Promise<ScopeDto[]> {
    return this.service.updateScopes(id, body.scopes);
  }

  @Delete(':id/scope')
  @HttpCode(200)
  @ApiIdParam()
  @ApiResponse({ status: 200, type: [ScopeDto] })
  @ApiNotFound('Client not found')
  deleteScopes(@Param('id') id: string, @Body() body: OAuthClientScopesDto) {
    return this.service.deleteScopes(id, body.scopes);
  }
}
