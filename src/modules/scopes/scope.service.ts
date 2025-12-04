import { Repository } from 'typeorm';
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Scope } from '@entities/scope.entity';
import { CreateScopeDto } from './dto/create-scope.dto';
import {
  GetScopesRequestDto,
  GetScopesResponseDto,
} from './dto/get-scopes.dto';
import { UpdateScopeDto } from './dto/update-scope.dto';

@Injectable()
export class ScopeService {
  constructor(@InjectRepository(Scope) private repo: Repository<Scope>) {}

  async findOne(id: string) {
    const scope = await this.repo.findOne({ where: { id } });
    if (!scope) {
      throw new NotFoundException('Scope not found');
    }
    return scope;
  }

  async findAll(dto: GetScopesRequestDto): Promise<GetScopesResponseDto> {
    const { limit = 20, page = 1, orderBy = 'id', sort = 'asc' } = dto;
    const [items, total] = await this.repo.findAndCount({
      order: { [orderBy]: sort },
      take: limit,
      skip: (page - 1) * limit,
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

  async create(dto: CreateScopeDto) {
    try {
      const scope = this.repo.create(dto);
      return await this.repo.save(scope);
    } catch (err) {
      const code = err.code ?? err.driverError?.code;
      if (code === '23505') {
        throw new BadRequestException(
          `Scope with name [${dto.name}] already exists`,
        );
      }
      throw new InternalServerErrorException('Failed to create a new scope');
    }
  }

  async update(id: string, dto: UpdateScopeDto) {
    try {
      // preload создаёт сущность с указанным id, но не загружает из базы полностью
      const scope = await this.repo.preload({ id, ...dto });
      if (!scope) {
        throw new NotFoundException('Scope not found');
      }
      return await this.repo.save(scope);
    } catch (err) {
      const code = err.code ?? err.driverError?.code;
      if (code === '23505') {
        throw new BadRequestException(
          `Scope with name [${dto.name}] already exists`,
        );
      }
      if (err instanceof NotFoundException) {
        throw err;
      }

      throw new InternalServerErrorException('Failed to create a new scope');
    }
  }

  async delete(id: string) {
    const result = await this.repo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Scope not found');
    }
    return { deleted: true };
  }
}
