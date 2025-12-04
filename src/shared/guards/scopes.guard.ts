// src/auth/scopes.guard.ts
import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { SCOPES_KEY } from '@shared/decorators/scopes.decorator';

@Injectable()
export class ScopesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredScopes =
      this.reflector.getAllAndOverride<string[]>(SCOPES_KEY, [
        context.getHandler(),
        context.getClass(),
      ]) || [];

    if (!requiredScopes.length) return true;

    const req = context.switchToHttp().getRequest();
    const user = req.user || {};
    // token может содержать поле scope: "a b c" или scope: ["a","b"]
    let userScopes: string[] = [];
    if (typeof user.scope === 'string')
      userScopes = user.scope.split(' ').filter(Boolean);
    else if (Array.isArray(user.scope)) userScopes = user.scope;

    const ok = requiredScopes.every((s) => userScopes.includes(s));
    if (!ok) throw new ForbiddenException('insufficient_scope');
    return true;
  }
}
