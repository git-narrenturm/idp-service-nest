// src/users/users.service.ts  (замени/допиши существующий)
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '@entities/user.entity';
import * as bcrypt from 'bcrypt';
import { GetUsersRequestDto, GetUsersResponseDto } from './dto/get-users.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { UserDto } from './dto/user.dto';
import { Role } from '@entities/role.entity';
import { Scope } from '@entities/scope.entity';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private userRepo: Repository<User>,
    @InjectRepository(Role) private roleRepo: Repository<Role>,
    @InjectRepository(Scope) private scopeRepo: Repository<Scope>,
  ) {}

  // async findByPlainToken(token: string) {
  //     const items = await this.repo.find({ relations: ['user', 'client'] });
  //     for (const it of items) {
  //       const match = await bcrypt.compare(token, it.tokenHash);
  //       if (match) return it;
  //     }
  //     return null;
  //   }

  async verifyPassword(password: string, passwordHash: string) {
    return await bcrypt.compare(password, passwordHash);
  }

  async findByUsername(username: string) {
    const user = this.userRepo.findOne({ where: { email: username } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async findById(id: string) {
    const user = this.userRepo.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async findAll(dto: GetUsersRequestDto): Promise<GetUsersResponseDto> {
    const { limit = 20, page = 1, orderBy = 'id', sort = 'asc' } = dto;
    const [items, total] = await this.userRepo.findAndCount({
      order: { [orderBy]: sort },
      take: limit,
      skip: (page - 1) * limit,
      relations: ['roles', 'scopes'],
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

  async create(dto: CreateUserDto): Promise<UserDto> {
    const hashed = await bcrypt.hash(dto.password, 10);

    const roles = dto.roles?.length
      ? await this.roleRepo.find({
          where: dto.roles.map((name) => ({ name })),
        })
      : [];

    // const scopes = dto.scopes?.length
    //   ? await this.scopesRepo.find({
    //       where: dto.scopes.map((name) => ({ name })),
    //     })
    //   : [];

    // Проверка на отсутствующие роли
    if (dto.roles?.length && roles.length !== dto.roles.length) {
      const found = roles.map((r) => r.name);
      const missing = dto.roles.filter((name) => !found.includes(name));
      throw new BadRequestException(`Roles not found: ${missing.join(', ')}`);
    }

    // Проверка на отсутствующие scopes
    // if (dto.scopes?.length && scopes.length !== dto.scopes.length) {
    //   const found = scopes.map((s) => s.name);
    //   const missing = dto.scopes.filter((name) => !found.includes(name));
    //   throw new BadRequestException(`Scopes not found: ${missing.join(', ')}`);
    // }

    const user = this.userRepo.create({
      email: dto.email,
      name: dto.name,
      passwordHash: hashed,
      roles,
      // scopes,
    });

    return this.userRepo.save(user);
  }

  async update(id: string, dto: UpdateUserDto): Promise<User> {
    const user = await this.findById(id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (dto.password) {
      user.passwordHash = await bcrypt.hash(dto.password, 10);
    }

    if (dto.roles) {
      const roles = await this.roleRepo.find({
        where: dto.roles.map((name) => ({ name })),
      });

      if (roles.length !== dto.roles.length) {
        const found = roles.map((r) => r.name);
        const missing = dto.roles.filter((name) => !found.includes(name));
        throw new BadRequestException(`Roles not found: ${missing.join(', ')}`);
      }

      user.roles = roles;
    }

    // if (dto.scopes) {
    //   const scopes = await this.scopesRepo.find({
    //     where: dto.scopes.map((name) => ({ name })),
    //   });

    //   if (scopes.length !== dto.scopes.length) {
    //     const found = scopes.map((s) => s.name);
    //     const missing = dto.scopes.filter((name) => !found.includes(name));
    //     throw new BadRequestException(
    //       `Scopes not found: ${missing.join(', ')}`,
    //     );
    //   }

    //   user.scopes = scopes;
    // }

    if (dto.name !== undefined) user.name = dto.name;
    if (dto.email !== undefined) user.email = dto.email;

    return this.userRepo.save(user);
  }

  // async setRoles(id: string, roles: string[]) {
  //   // const u = await this.findById(id);
  //   // if (!u) throw new NotFoundException('User not found');
  //   // u.roles = roles;
  //   // return this.repo.save(u);
  // }

  async remove(id: string) {
    const result = await this.userRepo.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    return { success: true };
  }

  async findRoles(id: string) {
    const user = await this.userRepo.findOne({
      where: { id },
      relations: { roles: true },
    });

    if (!user) {
      throw new NotFoundException(`User with id [${id}] not found`);
    }

    return user.roles;
  }

  async findScopes(id: string) {
    const user = await this.userRepo.findOne({
      where: { id },
      relations: { scopes: true },
    });

    if (!user) {
      throw new NotFoundException(`User with id [${id}] not found`);
    }

    return user.scopes;
  }
}
