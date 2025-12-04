import {
  Controller,
  Post,
  Req,
  Body,
  Get,
  UseGuards,
  Headers,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { Public } from '@shared/decorators/public.decorator';
import { TokenRequestDto } from '@auth/dto/token-request.dto';
import { ApiTags } from '@nestjs/swagger';

@Public()
@ApiTags('Authentification')
@Controller('auth')
export class AuthController {
  constructor(private service: AuthService) {}

  @Post('token')
  async token(@Body() dto: TokenRequestDto) {
    return this.service.generateToken(dto);
  }

  @Get('authorize')
  async authorizeRedirect() {}

  @Post('authorize')
  async authorize() {}
}
