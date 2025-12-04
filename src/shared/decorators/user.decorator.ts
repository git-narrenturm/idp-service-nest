// import { createParamDecorator, ExecutionContext, UnauthorizedException } from '@nestjs/common'
// import { UserDto, UserRole } from '@shared/dto/user.dto'

// export const User = createParamDecorator((data: unknown, ctx: ExecutionContext): UserDto => {
//   const request = ctx.switchToHttp().getRequest()
//   const { user } = request

//   if (!user?.id) {
//     throw new UnauthorizedException('User not authenticated')
//   }

//   return {
//     userId: request.user.id,
//     role: request.user.role as UserRole,
//   }
// })
