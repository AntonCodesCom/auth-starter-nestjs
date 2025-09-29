import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { RestrictedModule } from './restricted/restricted.module';

@Module({
  imports: [AuthModule, RestrictedModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
