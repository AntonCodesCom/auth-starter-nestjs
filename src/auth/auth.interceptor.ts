import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  UnauthorizedException,
} from '@nestjs/common';
import { verify } from 'jsonwebtoken';
import { Observable } from 'rxjs';
import env from 'src/env';

/**
 * @todo unit test
 */
@Injectable()
export class AuthInterceptor implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler<any>,
  ): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const { authorization } = req.headers;
    if (!authorization) {
      throw new UnauthorizedException('No `Authorization` header.');
    }
    const authParts = authorization.split(' ');
    if (authParts[0] !== 'Bearer') {
      throw new UnauthorizedException('Only `Bearer` token type is supported.');
    }
    const accessToken = authParts[1];
    try {
      const { JWT_SECRET } = env();
      const decoded = verify(accessToken, JWT_SECRET);
      // req.userId = decoded.sub as string;
      return next.handle();
    } catch (err) {
      throw new UnauthorizedException();
    }
  }
}
