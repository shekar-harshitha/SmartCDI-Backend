import { Module } from '@nestjs/common';
import { LoggerService } from '../logger.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Medication } from './entities/medication.entity';
import { MedicationController } from './medications.controller';
import { MedicationsService } from './medications.service';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [UsersModule, TypeOrmModule.forFeature([Medication])],
  controllers: [MedicationController],
  providers: [MedicationsService, LoggerService],
  exports: [MedicationsService],
})
export class MedicationsModule{}
