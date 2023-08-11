import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Vital } from './entities/vital.entity';
import { Repository } from 'typeorm';
import { LoggerService } from 'src/logger.service';
import { CreateVitalDto } from './dto/create-vital.dto';
import { Phase } from 'src/patients/entities/patient-phase.enum';

@Injectable()
export class VitalsService {
  constructor(
    @InjectRepository(Vital)
    private readonly vitalRepository: Repository<Vital>,
    @Inject(LoggerService) private logger: LoggerService,
  ) {}

  async vitalMetaData(user, createVitalDto) {
    const createdBy = user.id;
    const assignedId = user.id;
    const bmi = createVitalDto.weight/(createVitalDto.height * createVitalDto.height);
    let phase;
    if(user.role === 'cdi') {
      phase = Phase.CDI_PHASE;
    } else if(user.role === 'provider') {
      phase = Phase.PROVIDER_PHASE;
    } else  if(user.role === 'auditor') {
      phase = Phase.AUDITOR_PHASE;
    } else {
      phase = Phase.MANAGER_PHASE;
    }
    const vitalMetaData = {
      createdBy,
      assignedId,
      bmi,
      phase
    }
    return vitalMetaData;
  }

  async createVitalSign(createVitalDto: CreateVitalDto, vitalMetaData) {
    try {
      this.logger.log(
        `In Vital service create vital detail for patient ${createVitalDto.patientId}`,
      );
      createVitalDto.createdBy = vitalMetaData.createdBy;
      createVitalDto.assignedId = vitalMetaData.assignedId;
      createVitalDto.bmi = vitalMetaData.bmi;
      createVitalDto.phase = vitalMetaData.phase;

      return await this.vitalRepository.save(
        this.vitalRepository.create(createVitalDto),
      );
    } catch (error) {
      this.logger.error(
        `In Vital Service create vital detail for patient ${createVitalDto.patientId} Error: ${error.message}`,
        error.stack,
      );
      throw new Error(error.message);
    }
  }
}
