import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LoggerService } from 'src/logger.service';
import { ProspectiveReview } from './entities/prospectiveReview.entity';
import { CreatePRDto } from './dto/create-pr.dto';
import { UpdatePRDto } from './dto/update-pr.dto';

@Injectable()
export class ProspectiveReviewsService {
  constructor(
    @InjectRepository(ProspectiveReview)
    private readonly prospectiveReviewRepository: Repository<ProspectiveReview>,
    @Inject(LoggerService) private logger: LoggerService,
  ) {}

  async createProspectiveReview(createPRDto: CreatePRDto) {
    try {
      this.logger.log(
        `In Prospective Review service create PR for patient ${createPRDto.patientId}`,
      );

      return await this.prospectiveReviewRepository.save(
        this.prospectiveReviewRepository.create(createPRDto),
      );
    } catch (error) {
      this.logger.error(
        `In Prospective Review service create PR for patient ${createPRDto.patientId} Error: ${error.message}`,
        error.stack,
      );
      throw new Error(error.message);
    }
  }

  async fetchPRDatatForPatient(patientId: string) {
    try {
      this.logger.log(
        `In Prospective Review service get PR data for patient ${patientId}`,
      );
      return await this.prospectiveReviewRepository.find({
        where: {
          patientId: patientId,
        },
        select: [
          'id',
          'icdCode',
          'diagnosticStatement',
          'hccV24',
          'hccV28',
          'providerNotes',
          'providerConfirmation',
          'providerNotes',
          'supportDocument',
          'patientId',
        ],
      });
    } catch (error) {
      this.logger.error(
        `In Prospective Review service get PR data for patient ${patientId} Error:  ${error.message}`,
        error.stack,
      );
      throw new Error(error.message);
    }
  }

  async updateStatus(patientId: string, UpdatePRDto: UpdatePRDto) {
    try {
      this.logger.log(
        `In Prospective Review service update status for patient ${patientId}`,
      );
      return await this.prospectiveReviewRepository.update(
        {
          patientId: patientId,
        },
        {
          providerConfirmation:
            UpdatePRDto.providerConfirmation == 'yes' ? true : false,
          updatedBy: UpdatePRDto.updatedBy,
          providerNotes: UpdatePRDto.providerNotes,
        },
      );
    } catch (error) {
      this.logger.error(
        `In Prospective Review service update status for patient ${patientId} Error: ${error.message}`,
        error.stack,
      );
      throw new Error(error.message);
    }
  }
}
