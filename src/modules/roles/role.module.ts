import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Role } from '@entities/role.entity';
import { RoleService } from './role.service';
import { Scope } from '@entities/scope.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Role, Scope])],
  providers: [RoleService],
  exports: [RoleService],
})
export class RoleModule {}
