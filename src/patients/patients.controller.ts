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
} from '@nestjs/common';
import { LoggerService } from '../logger.service';
import { PatientsService } from './patients.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { FileInterceptor } from '@nestjs/platform-express';
import { CreatePatientDto, PatientDetailDto } from './dto/create-patient.dto';
import { UsersService } from 'src/users/users.service';

@Controller('patient')
export class PatientController {
  constructor(
    @Inject(LoggerService) private logger: LoggerService,
    private readonly patientsService: PatientsService,
    private readonly usersService: UsersService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  findAllPatients(@Req() req: any, @Query() query: PatientDetailDto,
  @Query('orderBy') orderBy: 'fullName' | 'AWV' = 'fullName', // Order by full name by default
  @Query('order') order: 'asc' | 'desc' = 'asc', // Order in ascending by default
) {
    try {
      this.logger.log(
        `In Patient Controller findAllPatients asigned to that user id ${req.user.id}`,
      );
      return this.patientsService.findPatientsByUserId(req.user.id, {
        ...query,
      });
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
      const assigneeId = await this.usersService.fetchAssigneeId('cdi');
      const createPatientDtoArray: CreatePatientDto[] = patientData.map(
        (data) => ({
          fullname: data.fullname,
          firstName: data.firstName,
          lastName: data.lastName,
          dob: data.dob,
          pcpName: data.pcpName,
          pcpNpi: data.pcpNpi,
          providerName: data.providerName,
          AWV: data.AWV,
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
}
