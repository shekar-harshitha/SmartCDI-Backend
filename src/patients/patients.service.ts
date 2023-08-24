import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Patient } from './entities/patient.entity';
import { DeepPartial, Repository } from 'typeorm';
import { LoggerService } from '../logger.service';
import * as fs from 'fs';
import * as fastcsv from 'fast-csv';
import { User } from '../users/entities/user.entity';
import { UsersService } from '../users/users.service';
import { CreatePatientDto, PatientDetailDto, UpdatePatientDto } from './dto/create-patient.dto';

@Injectable()
export class PatientsService {
  constructor(
    @InjectRepository(Patient)
    private readonly patientRepository: Repository<Patient>,
    @Inject(LoggerService) private logger: LoggerService,
  ) { }

  // General csv file parser
  async csvFileParser(fileData: string): Promise<any[]> {
    const rows = fileData.split(/\r?\n/);
    const headers = rows[0].split(',');
    const data = [];

    for (let i = 1; i < rows.length; i++) {
      const row = rows[i].trim();

      // Skip empty rows
      if (!row) continue;
      const rowValues = row.split(',');

      const rowData = {};
      for (let j = 0; j < headers.length; j++) {
        // Remove \r from row values
        rowData[headers[j]] = rowValues[j].replace(/\r/g, '');
      }
      data.push(rowData);
    }
    return data;
  }

  async findPatientsByUserId(assignedId: string, query: PatientDetailDto): Promise<Patient[]> {
    this.logger.log(`In Patient Service findByUserId ${assignedId}`);
    try {
      const orderField = query.orderBy ? query.orderBy : 'AWV';
      const sortOrder = query.order === 'desc' ? 'desc' : 'asc';

      return await this.patientRepository.find({
        where: {
          assignedId,
          id: query.patientId,
        },
        order: {
          [orderField]: sortOrder,
        },
        select: ['id', 'fullname', 'AWV', 'pcpName', 'providerName', 'dob', 'pcpNpi'],
      });
    } catch (error) {
      this.logger.error(
        `In Patient Service findByUserId retrieving patient: ${error.message}`,
        error.stack,
      );
      throw new Error(error.message);
    }
  }

  async uploadPatientDetail(
    createPatientDto: CreatePatientDto[]): Promise<void> {
    try {
      this.logger.log(`In Patient Service uploadPatientDetail to the database`);
      await this.patientRepository.save(this.patientRepository.create(createPatientDto));
    } catch (error) {
      this.logger.error(
        `In Patient Service error uploadPatientDetail: ${error.message}`,
        error.stack,
      );
      throw new Error(error.message);
    }
  }

  async updateAssignedId(updatePatientDto: UpdatePatientDto) {
    console.log(updatePatientDto);
    this.logger.log(
      `In Patient service update assigned id for patient ${updatePatientDto.id}`,
    );
    try {
      return await  this.patientRepository.update({id: updatePatientDto.id}, { assignedId: updatePatientDto.assignedId, status: updatePatientDto.status })
    } catch (error) {
      this.logger.error(
        `In Patient service update assigned id for patient ${updatePatientDto.id} has Error: ${error.message}`,
        error.stack,
      );
      throw new Error(error.message);
    }
  }
}
