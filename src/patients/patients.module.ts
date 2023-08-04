import { Module } from '@nestjs/common';
import { PatientsService } from './patients.service';
import { LoggerService } from '../logger.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Patient } from './entities/patient.entity';
import { PatientController } from './patients.controller';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [UsersModule, TypeOrmModule.forFeature([Patient])],
  controllers: [PatientController],
  providers: [PatientsService, LoggerService],
  exports: [PatientsService],
})
export class PatientsModule{}
