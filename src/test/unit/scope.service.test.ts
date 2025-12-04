import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Scope } from '@entities/scope.entity';
import { ScopeService } from '@scopes/scope.service';

import {
  BadRequestException,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';

describe('ScopeService', () => {
  let service: ScopeService;
  let repo: jest.Mocked<Repository<Scope>>;

  const mockRepo = () => ({
    findOne: jest.fn(),
    findAll: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    preload: jest.fn(),
    delete: jest.fn(),
  });

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ScopeService,
        { provide: getRepositoryToken(Scope), useFactory: mockRepo },
      ],
    }).compile();

    service = module.get<ScopeService>(ScopeService);
    repo = module.get(getRepositoryToken(Scope));
  });

  describe('findOne', () => {
    it('should throw NotFoundException if not found', async () => {
      repo.findOne.mockResolvedValue(null);

      await expect(service.findOne('1')).rejects.toThrow(NotFoundException);
    });

    it('should return a scope if found', async () => {
      const scope = { id: '1', name: 'test' } as Scope;
      repo.findOne.mockResolvedValue(scope);

      const result = await service.findOne('1');
      expect(result).toEqual(scope);
      expect(repo.findOne).toHaveBeenCalledWith({ where: { id: '1' } });
    });
  });

  describe('create', () => {
    it('should throw BadRequestException when duplicate name', async () => {
      const dto = { name: 'test' };
      repo.create.mockReturnValue(dto as Scope);

      repo.save.mockRejectedValue({ code: '23505' });

      await expect(service.create(dto)).rejects.toThrow(BadRequestException);
    });

    it('should throw InternalServerErrorException on unknown error', async () => {
      const dto = { name: 'test' };
      repo.create.mockReturnValue(dto as Scope);

      repo.save.mockRejectedValue(new Error('DB error'));

      await expect(service.create(dto)).rejects.toThrow(
        InternalServerErrorException,
      );
    });
  });

  describe('delete', () => {
    it('should delete scope if exists', async () => {
      repo.delete.mockResolvedValue({ affected: 1 } as any);

      const result = await service.delete('1');
      expect(result).toEqual({ deleted: true });
      expect(repo.delete).toHaveBeenCalledWith('1');
    });

    it('should throw NotFoundException if not exists', async () => {
      repo.delete.mockResolvedValue({ affected: 0 } as any);

      await expect(service.delete('1')).rejects.toThrow(NotFoundException);
    });
  });
});
