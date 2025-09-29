import { Module } from '@nestjs/common';
import { RestrictedController } from './restricted.controller';

@Module({
  controllers: [RestrictedController],
})
export class RestrictedModule {}
