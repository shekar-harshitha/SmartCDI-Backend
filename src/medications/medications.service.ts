import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Medication } from './entities/medication.entity';
import { Repository } from 'typeorm';
import { LoggerService } from 'src/logger.service';
import { CreateMedicationDto } from './dto/create-medication.dto';
import { Phase } from 'src/patients/entities/patient-phase.enum';

@Injectable()
export class MedicationsService {
  constructor(
    @InjectRepository(Medication)
    private readonly medicationRepository: Repository<Medication>,
    @Inject(LoggerService) private logger: LoggerService,
  ) {}

  async createMedication(createMedicationDto: CreateMedicationDto) {
    try {
      this.logger.log(
        `In Medication service create Medication detail for patient ${createMedicationDto.patientId}`,
      );

      return await this.medicationRepository.save(
        this.medicationRepository.create(createMedicationDto),
      );
    } catch (error) {
      this.logger.error(
        `In Medication Service create Medication detail for patient ${createMedicationDto.patientId} Error: ${error.message}`,
        error.stack,
      );
      throw new Error(error.message);
    }
  }

  async getMedication(patientId: string) {
    try {
      this.logger.log(
        `In Medication service get Medication detail for patient ${patientId}`,
      );

      return await this.medicationRepository.find({
        where: {
          patientId: patientId,
        },
        select: [
          'id',
          'name',
          'strength',
          'route',
          'frequency',
          'current',
          'ammended',
          'patientId',
        ],
      });
    } catch (error) {
      this.logger.error(
        `In Medication Service get Medication detail for patient ${patientId} Error: ${error.message}`,
        error.stack,
      );
      throw new Error(error.message);
    }
  }
}
