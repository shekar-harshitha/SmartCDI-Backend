import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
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
    const height = createVitalDto.height * 12;
    const bmi = (createVitalDto.weight/( height * height)) * 703;
    const vitalMetaData = {
      createdBy,
      bmi
    }
    return vitalMetaData;
  }

  async createVitalSign(createVitalDto: CreateVitalDto, vitalMetaData) {
    try {
      this.logger.log(
        `In Vital service create vital detail for patient ${createVitalDto.patientId}`,
      );
      createVitalDto.createdBy = vitalMetaData.createdBy;
      createVitalDto.bmi = vitalMetaData.bmi;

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

  async fetchingVitalsForPatient(patientId:string){   
  try {
    this.logger.log(
      `In vital signs service get vitalsigns data for patient ${patientId}`,
    );
    const vitals = await this.vitalRepository.find({
      where: {
        patientId: patientId
      },
      select: [
        'id',
        'dos',
        'hr',
        'bp',
        'height',
        'weight',
        'bmi',
        'current',
        'patientId'
      ],
    });

    // Convert decimal heights to feet and inches format
    const vitalSign = vitals.map((vital) => ({
      ...vital,
      height: vital.height.toString().replace('.', "' ") + "''", // Assuming you have a function for conversion
    }));

    return vitalSign;
  } catch (error) {
    this.logger.error(
      `In vital signs service get vitalsigns data for patient ${patientId} Error:  ${error.message}`,
      error.stack,
    );
    throw new Error(error.message);
  }
 } 
}

