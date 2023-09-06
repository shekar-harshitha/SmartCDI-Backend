import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Inject,
  Param,
  Post,
  Req,
  UseGuards,
  Put,
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { LoggerService } from 'src/logger.service';
import { ProspectiveReviewsService } from './prospectiveReview.service';
import { CreatePRDto } from './dto/create-pr.dto';
import { UpdatePRDto } from './dto/update-pr.dto';

@Controller('propective-review')
export class ProspectiveReviewController {
  constructor(
    @Inject(LoggerService) private logger: LoggerService,
    private readonly prospectiveReviewsService: ProspectiveReviewsService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async createProspectiveReview(
    @Req() req: any,
    @Body() createPRDto: CreatePRDto,
  ): Promise<any> {
    try {
      this.logger.log(
        `In Prospective Review Controller create PR for patient ${createPRDto.patientId}`,
      );
      const user = req.user;
      createPRDto.createdBy = user.id;
      createPRDto.updatedBy = user.id;
      return await this.prospectiveReviewsService.createProspectiveReview(
        createPRDto,
      );
    } catch (error) {
      this.logger.error(
        `In Prospective Review Controller create PR for patient ${createPRDto.patientId} Error:  ${error.message}`,
        error.stack,
      );
      throw new HttpException(
        'Internal server error ',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @UseGuards(JwtAuthGuard)
  @Get(':patientId')
  getPatientPRData(@Param('patientId') patientId: string): Promise<any> {
    try {
      this.logger.log(
        `In Prospective Review Controller get PR data for patient ${patientId}`,
      );
      return this.prospectiveReviewsService.fetchPRDatatForPatient(patientId);
    } catch (error) {
      this.logger.error(
        `In Prospective Review Controller get PR data for patient ${patientId} Error:  ${error.message}`,
        error.stack,
      );
      throw new HttpException(
        'Internal server error ',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @UseGuards(JwtAuthGuard)
  @Put(':patientId')
  async updateStatus(
    @Param('patientId') patientId: string,
    @Req() req: any,
    @Body() UpdatePRDto: UpdatePRDto,
  ): Promise<any> {
    try {
      console.log(UpdatePRDto)
      this.logger.log(
        `In Prospective Review controller update status for patient ${patientId}`,
      );
      const user = req.user;
      UpdatePRDto.updatedBy = user.id;
      const resultMessage = await this.prospectiveReviewsService.updateStatus(
        patientId,
        UpdatePRDto,
      );

      return 'Status updated successfully';
    } catch (error) {
      this.logger.error(
        `In Prospective Review controller update status for patient ${patientId} Error: ${error.message}`,
        error.stack,
      );
      throw new Error(error.message);
    }
  }
}
