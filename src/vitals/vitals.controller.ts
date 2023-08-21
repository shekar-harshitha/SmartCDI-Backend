import {
  Body,
  Controller,
  HttpException,
  HttpStatus,
  Inject,
  Param,
  Post,
  Get,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { LoggerService } from 'src/logger.service';
import { CreateVitalDto } from './dto/create-vital.dto';
import { VitalsService } from './vitals.service';

@Controller('vital')
export class VitalController {
  constructor(
    @Inject(LoggerService) private logger: LoggerService,
    private readonly vitalsService: VitalsService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async createVitalSign(@Req() req: any, @Body() createVitalDto: CreateVitalDto): Promise<any> {
    try {
      this.logger.log(
        `In Vital Controller create vital for patient ${createVitalDto.patientId}`,
      );
      const user = req.user;
      const vitalMetaData = await this.vitalsService.vitalMetaData(user, createVitalDto);
      return await this.vitalsService.createVitalSign(createVitalDto, vitalMetaData);
    } catch (error) {
      this.logger.error(
        `In Vital Controller create vital for patient ${createVitalDto.patientId} Error:  ${error.message}`,
        error.stack,
      );
      throw new HttpException(
        'Internal server error ',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // @UseGuards(JwtAuthGuard)
  @Get(':patientId')
  getPatientVitalSign(@Param('patientId') patientId:string): Promise<any> {
    try {
      this.logger.log(
        `In vital signs Controller get vitalsigns data for patient ${patientId}`,
      );
      return this.vitalsService.fetchingVitalsForPatient(patientId);
    } catch (error) {
      this.logger.error(
        `In vital signs Controller get vitalsigns data for patient ${patientId} Error:  ${error.message}`,
        error.stack,
      );
      throw new HttpException(
        'Internal server error ',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }   
}

