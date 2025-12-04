import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Scope } from '@entities/scope.entity';
import { ScopeService } from './scope.service';

@Module({
  imports: [TypeOrmModule.forFeature([Scope])],
  providers: [ScopeService],
  exports: [ScopeService],
})
export class ScopeModule {}
