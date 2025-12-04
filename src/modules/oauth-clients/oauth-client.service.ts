import * as bcrypt from 'bcrypt';
import { In, Repository } from 'typeorm';
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { OAuthClient } from '@entities/oauth-client.entity';
import {
  GetOAuthClientRequestDto,
  GetOAuthClientResponseDto,
} from './dto/get-oauth-client.dto';
import { OAuthClientDto } from './dto/oauth-client.dto';
import { CreateOAuthClientDto } from './dto/create-oauth-client.dto';
import { Scope } from '@entities/scope.entity';
import { UpdateOAuthClientDto } from './dto/update-oauth-client.dto';
import { ScopeDto } from '../scopes/dto/scope.dto';

@Injectable()
export class OAuthClientService {
  constructor(
    @InjectRepository(OAuthClient) private clientRepo: Repository<OAuthClient>,
    @InjectRepository(Scope) private scopeRepo: Repository<Scope>,
  ) {}

  async findAll(
    dto: GetOAuthClientRequestDto,
  ): Promise<GetOAuthClientResponseDto> {
    const { limit = 20, page = 1, orderBy = 'id', sort = 'asc' } = dto;
    const [items, total] = await this.clientRepo.findAndCount({
      order: { [orderBy]: sort },
      take: limit,
      skip: (page - 1) * limit,
      relations: ['scopes'],
    });
    const response = {
      items,
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
      cached: false,
    };
    return response;
  }

  async findOne(id: string): Promise<OAuthClientDto | null> {
    const client = await this.clientRepo.findOne({ where: { id } });
    if (!client) {
      throw new NotFoundException('Client not found');
    }
    return client;
  }

  async findByClientId(clientId: string): Promise<OAuthClient | null> {
    const client = await this.clientRepo.findOne({
      where: { clientId },
      relations: ['scopes'],
    });
    if (!client) {
      throw new NotFoundException('Client not found');
    }
    return client;
  }

  async create(dto: CreateOAuthClientDto): Promise<OAuthClientDto> {
    try {
      const { scopes: scopeNames, clientSecret, ...rest } = dto;
      const hashed = await bcrypt.hash(clientSecret, 10);

      // Создаём сущность
      const client = this.clientRepo.create({
        clientSecretHash: hashed,
        ...rest,
      });

      // Если переданы scopes — загружаем одним запросом через IN(...)
      if (scopeNames?.length) {
        const scopes = await this.scopeRepo.find({
          where: { name: In(scopeNames) },
        });

        // Проверяем недостающие scopes без доп. запросов
        if (scopes.length !== scopeNames.length) {
          const foundNames = scopes.map((s) => s.name);
          const missing = scopeNames.filter((s) => !foundNames.includes(s));
          throw new BadRequestException(
            `Scopes not found: ${missing.join(', ')}`,
          );
        }

        client.scopes = scopes;
      }

      return await this.clientRepo.save(client);
    } catch (err) {
      const code = err.code ?? err.driverError?.code;

      if (code === '23505') {
        throw new BadRequestException(
          `Client app with id [${dto.clientId}] already exists`,
        );
      }

      if (err instanceof BadRequestException) {
        throw err;
      }

      throw new InternalServerErrorException(
        'Failed to create a new client app',
      );
    }
  }

  async update(id: string, dto: UpdateOAuthClientDto): Promise<OAuthClientDto> {
    try {
      const { scopes: scopeNames, clientSecret, ...rest } = dto;

      const hashed = await bcrypt.hash(clientSecret, 10);

      // preload — загрузить сущность и обновить поля
      const client = await this.clientRepo.preload({
        id,
        clientSecretHash: hashed,
        ...rest,
      });

      if (!client) {
        throw new NotFoundException(`OAuthClient with id [${id}] not found`);
      }

      // Если переданы новые scopes — загружаем одним запросом IN(...)
      if (scopeNames) {
        // пустой массив → очистить scopes
        if (scopeNames.length === 0) {
          client.scopes = [];
        } else {
          const scopes = await this.scopeRepo.find({
            where: { name: In(scopeNames) },
          });

          if (scopes.length !== scopeNames.length) {
            const found = scopes.map((s) => s.name);
            const missing = scopeNames.filter((s) => !found.includes(s));
            throw new BadRequestException(
              `Scopes not found: ${missing.join(', ')}`,
            );
          }

          client.scopes = scopes;
        }
      }

      // Сохранить изменения
      return await this.clientRepo.save(client);
    } catch (err) {
      const code = err.code ?? err.driverError?.code;

      if (code === '23505') {
        throw new BadRequestException(
          `Client app with id [${id}] already exists`,
        );
      }

      if (
        err instanceof NotFoundException ||
        err instanceof BadRequestException
      ) {
        throw err;
      }

      throw new InternalServerErrorException(`Failed to update client app`);
    }
  }

  async delete(id: string) {
    const result = await this.clientRepo.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`OAuthClient with id=${id} not found`);
    }

    return { success: true };
  }

  async getScopes(id: string): Promise<ScopeDto[]> {
    const client = await this.findOne(id);

    if (!client) {
      throw new NotFoundException(`OAuthClient with id [${id}] not found`);
    }

    return client.scopes;
  }

  async addScopes(id: string, scopeNames: string[]): Promise<ScopeDto[]> {
    const client = await this.findOne(id);

    if (!client) {
      throw new NotFoundException(`OAuthClient with id [${id}] not found`);
    }

    const scopes = await this.scopeRepo.find({
      where: { name: In(scopeNames) },
    });

    if (scopes.length !== scopeNames.length) {
      const found = scopes.map((s) => s.name);
      const missing = scopeNames.filter((s) => !found.includes(s));

      throw new BadRequestException(`Scopes not found: ${missing.join(', ')}`);
    }

    client.scopes = [...client.scopes, ...scopes];

    const result = await this.clientRepo.save(client);

    return result.scopes;
  }

  async updateScopes(id: string, scopeNames: string[]): Promise<ScopeDto[]> {
    const client = await this.findOne(id);
    if (!client) {
      throw new NotFoundException(`OAuthClient with id [${id}] not found`);
    }

    const scopes = await this.scopeRepo.find({
      where: { name: In(scopeNames) },
    });

    if (scopes.length !== scopeNames.length) {
      const found = scopes.map((s) => s.name);
      const missing = scopeNames.filter((s) => !found.includes(s));

      throw new BadRequestException(`Scopes not found: ${missing.join(', ')}`);
    }

    client.scopes = scopes;

    const result = await this.clientRepo.save(client);

    return result.scopes;
  }

  async deleteScopes(id: string, scopeNames: string[]) {
    const client = await this.findOne(id);

    if (!client) {
      throw new NotFoundException(`OAuthClient with id [${id}] not found`);
    }

    client.scopes = client.scopes.filter((s) => !scopeNames.includes(s.name));

    return { success: true };
  }
}
