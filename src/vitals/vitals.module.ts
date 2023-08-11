import { Module } from '@nestjs/common';
import { LoggerService } from '../logger.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Vital } from './entities/vital.entity';
import { VitalController } from './vitals.controller';
import { VitalsService } from './vitals.service';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [UsersModule, TypeOrmModule.forFeature([Vital])],
  controllers: [VitalController],
  providers: [VitalsService, LoggerService],
  exports: [VitalsService],
})
export class VitalsModule{}
