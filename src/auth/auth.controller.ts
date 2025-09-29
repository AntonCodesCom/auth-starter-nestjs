import {
  Body,
  Controller,
  HttpCode,
  Post,
  UnauthorizedException,
  UseInterceptors,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import authGenerateAccessToken from './utils/generateAccessToken';
import env from 'src/env';
import { AuthInterceptor } from './auth.interceptor';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @HttpCode(200)
  @Post('login')
  login(@Body() loginDto: LoginDto) {
    const { username, password, jwtSecret } = env();
    if (loginDto.username !== username) {
      throw new UnauthorizedException();
    }
    if (loginDto.password !== password) {
      throw new UnauthorizedException();
    }
    const accessToken = authGenerateAccessToken(jwtSecret);
    return {
      accessToken,
    };
  }

  @UseInterceptors(AuthInterceptor)
  @HttpCode(204)
  @Post('verify')
  verify() {}
}
