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
    const { AUTH_USERNAME, AUTH_PASSWORD, JWT_SECRET } = env();
    if (loginDto.username !== AUTH_USERNAME) {
      throw new UnauthorizedException();
    }
    if (loginDto.password !== AUTH_PASSWORD) {
      throw new UnauthorizedException();
    }
    const accessToken = authGenerateAccessToken(JWT_SECRET);
    return {
      accessToken,
    };
  }

  @UseInterceptors(AuthInterceptor)
  @HttpCode(204)
  @Post('verify')
  verify() {
    // must be empty
  }
}
