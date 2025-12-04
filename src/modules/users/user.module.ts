import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '@entities/user.entity';
import { UserService } from '@users/user.service';

import { UserController } from '@users/user.controller';
import { Role } from '@entities/role.entity';
import { Scope } from '@entities/scope.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Role, Scope])],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService],
})
export class UsersModule {}
