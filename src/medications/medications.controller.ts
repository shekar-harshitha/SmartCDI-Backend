import {
  Body,
  Controller,
  HttpException,
  HttpStatus,
  Inject,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { LoggerService } from 'src/logger.service';
import { CreateMedicationDto } from './dto/create-medication.dto';
import { MedicationsService } from './medications.service';

@Controller('medication')
export class MedicationController {
  constructor(
    @Inject(LoggerService) private logger: LoggerService,
    private readonly medicationsService: MedicationsService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async createMedication(@Req() req: any, @Body() createMedicationDto: CreateMedicationDto): Promise<any> {
    try {
      this.logger.log(
        `In Medication Controller create Medication for patient ${createMedicationDto.patientId}`,
      );
      const user = req.user;
      createMedicationDto.createdBy = user.id;
      return await this.medicationsService.createMedication(createMedicationDto);
    } catch (error) {
      this.logger.error(
        `In Medication Controller create medication for patient ${createMedicationDto.patientId} Error:  ${error.message}`,
        error.stack,
      );
      throw new HttpException(
        'Internal server error ',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
