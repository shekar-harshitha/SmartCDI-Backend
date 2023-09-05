import {
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Inject,
  Post,
  UseGuards,
  Req,
  Body,
  UseInterceptors,
  UploadedFile,
  Query,
  Put
} from '@nestjs/common';
import { LoggerService } from '../logger.service';
import { PatientsService } from './patients.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { FileInterceptor } from '@nestjs/platform-express';
import { CreatePatientDto, PatientDetailDto, UpdatePatientDto } from './dto/create-patient.dto';
import { UsersService } from 'src/users/users.service';
import { Phase } from './entities/patient-phase.enum';

@Controller('patient')
export class PatientController {
  constructor(
    @Inject(LoggerService) private logger: LoggerService,
    private readonly patientsService: PatientsService,
    private readonly usersService: UsersService,
  ) { }

  @UseGuards(JwtAuthGuard)
  @Get()
  findAllPatients(@Req() req: any, @Query() query: PatientDetailDto) {
    try {
      this.logger.log(
        `In Patient Controller findAllPatients asigned to that user id ${req.user.id}`,
      );
      return this.patientsService.findPatientsByUserId(req.user.id, query);
    } catch (error) {
      this.logger.error(
        `In Patient Controller error findAllPatients: ${error.message}`,
        error.stack,
      );
      throw new HttpException(
        'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Post('/upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadPatientDetails(@UploadedFile() file: Express.Multer.File) {
    try {
      this.logger.log(
        `In Patient controller uploadPatientDetails using csv file`,
      );
      const patientData = await this.patientsService.csvFileParser(
        file.buffer.toString().trim(),
      );
      const assigneeId = await this.usersService.fetchAssigneeId(Phase.CDI_PHASE);
      const createPatientDtoArray: CreatePatientDto[] = patientData.map(
        (data) => ({
          fullname: data.fullname,
          firstName: data.firstName,
          lastName: data.lastName,
          dob: new Date(data.dob),
          pcpName: data.pcpName,
          pcpNpi: data.pcpNpi,
          providerName: data.providerName,
          AWV: new Date(data.AWV),
          assignedId: assigneeId,
        }),
      );
      await this.patientsService.uploadPatientDetail(createPatientDtoArray);
      return { message: 'CSV data uploaded to the database successfully.' };
    } catch (error) {
      this.logger.error(
        `In Patient Controller error uploadPatientDetails: ${error.message}`,
        error.stack,
      );
      throw new HttpException(
        'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @UseGuards(JwtAuthGuard)
  @Put('updateAssignedId')
  async updateAssignedId(@Body() updatePatientDto: UpdatePatientDto) {
    try {
      this.logger.log(
        `In patient controller update assigned id for a patient: ${updatePatientDto.id}`,
      );
      if(updatePatientDto.status === Phase.CDI_PHASE) {
        updatePatientDto.assignedId = await this.usersService.fetchProviderAssigneeId(Phase.PROVIDER_PHASE,updatePatientDto.pcpNpi);
        updatePatientDto.status = Phase.PROVIDER_PHASE
      }
      else if(updatePatientDto.status === Phase.PROVIDER_PHASE){
        updatePatientDto.assignedId = await this.usersService.fetchAssigneeId(Phase.AUDITOR_PHASE);
        updatePatientDto.status = Phase.AUDITOR_PHASE
      }
      return this.patientsService.updateAssignedId(updatePatientDto);
    } catch (error) {
      this.logger.error(
        `In patient controller update assigned id for a patient: ${updatePatientDto.id}`,
        error.stack,
      );
      throw new HttpException(
        'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
