import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { LoggerService } from '../logger.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UsersService, LoggerService],
  exports: [UsersService],
})
export class UsersModule {}
