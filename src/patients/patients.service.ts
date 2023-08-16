import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Patient } from './entities/patient.entity';
import { DeepPartial, Repository } from 'typeorm';
import { LoggerService } from '../logger.service';
import * as fs from 'fs';
import * as fastcsv from 'fast-csv';
import { User } from '../users/entities/user.entity';
import { UsersService } from '../users/users.service';
import { CreatePatientDto } from './dto/create-patient.dto';

@Injectable()
export class PatientsService {
  constructor(
    @InjectRepository(Patient)
    private readonly patientRepository: Repository<Patient>,
    @Inject(LoggerService) private logger: LoggerService,
  ) {}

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

  async findPatientsByUserId(assignedId: string, query): Promise<Patient[]> {
    this.logger.log(`In Patient Service findByUserId ${assignedId}`);
    try {
      const orderField = query.orderBy === 'AWV' ? 'AWV' : 'fullname'; // Default to 'fullname' if orderBy is not specified
    const sortOrder = query.order === 'asc' ? 'ASC' : 'DESC'; // Use 'asc' to set ascending order, otherwise descending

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
}
