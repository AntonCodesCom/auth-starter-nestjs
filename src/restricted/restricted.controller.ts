import { Controller, Get, UseInterceptors } from '@nestjs/common';
import { AuthInterceptor } from 'src/auth/auth.interceptor';

@UseInterceptors(AuthInterceptor)
@Controller('restricted')
export class RestrictedController {
  @Get('/')
  index() {
    return {
      message: `Only authenticated users should be able to see this message.\nServer datetime: ${new Date().toString()}`,
    };
  }
}
