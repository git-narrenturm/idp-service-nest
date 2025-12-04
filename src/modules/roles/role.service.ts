import { Repository } from 'typeorm';
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Role } from '@entities/role.entity';
import { Scope } from '@entities/scope.entity';
import { GetRolesRequestDto, GetRolesResponseDto } from './dto/get-roles.dto';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';

@Injectable()
export class RoleService {
  constructor(
    @InjectRepository(Role) private rolesRepo: Repository<Role>,
    @InjectRepository(Scope) private scopesRepo: Repository<Scope>,
  ) {}

  async findAll(dto: GetRolesRequestDto): Promise<GetRolesResponseDto> {
    const { limit = 20, page = 1, orderBy = 'id', sort = 'asc' } = dto;
    const [items, total] = await this.rolesRepo.findAndCount({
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

  async findOne(id: string) {
    const role = await this.rolesRepo.findOne({ where: { id } });
    if (!role) {
      throw new NotFoundException('Role not found');
    }
    return role;
  }

  async create(dto: CreateRoleDto) {
    try {
      const role = this.rolesRepo.create({ name: dto.name });

      if (dto.scopes?.length) {
        const scopes = await this.scopesRepo.find({
          where: dto.scopes.map((name) => ({ name })),
        });

        if (scopes.length !== dto.scopes.length) {
          const found = scopes.map((s) => s.name);
          const missing = dto.scopes.filter((s) => !found.includes(s));
          throw new BadRequestException(
            `Scopes not found: ${missing.join(', ')}`,
          );
        }

        role.scopes = scopes;
      }

      return await this.rolesRepo.save(role);
    } catch (err) {
      if (err.code === '23505') {
        throw new BadRequestException(
          `Role with name [${dto.name}] already exists`,
        );
      }
      if (err instanceof BadRequestException) {
        throw err;
      }
      throw new InternalServerErrorException('Failed to create a new role');
    }
  }

  async update(id: string, dto: UpdateRoleDto) {
    try {
      const role = await this.rolesRepo.findOne({
        where: { id },
        relations: ['scopes'],
      });

      if (!role) {
        throw new NotFoundException(`Role with id ${id} not found`);
      }

      // Обновление имени роли
      if (dto.name) {
        role.name = dto.name;
      }

      // Обновление scopes (если переданы)
      if (dto.scopes) {
        const scopes = await this.scopesRepo.find({
          where: dto.scopes.map((name) => ({ name })),
        });

        if (scopes.length !== dto.scopes.length) {
          const found = scopes.map((s) => s.name);
          const missing = dto.scopes.filter((s) => !found.includes(s));
          throw new BadRequestException(
            `Scopes not found: ${missing.join(', ')}`,
          );
        }

        role.scopes = scopes;
      }

      return await this.rolesRepo.save(role);
    } catch (err) {
      const code = err.code ?? err.driverError?.code;
      if (code === '23505') {
        throw new BadRequestException(
          `Role with name [${dto.name}] already exists`,
        );
      }
      if (err instanceof NotFoundException) {
        throw err;
      }

      throw new InternalServerErrorException('Failed to create a new role');
    }
  }

  async delete(id: string) {
    const result = await this.rolesRepo.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Role with id ${id} not found`);
    }

    return { success: true };
  }

  async getScopes(id: string) {
    const role = await this.rolesRepo.findOne({
      where: { id },
      relations: { scopes: true },
    });

    if (!role) {
      throw new NotFoundException(`Role with id [${id}] not found`);
    }

    return role.scopes;
  }

  async addScopes() {}

  async updateScopes() {}

  async deleteScopes() {}
}
