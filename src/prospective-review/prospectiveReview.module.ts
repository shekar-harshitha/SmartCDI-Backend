import { Module } from '@nestjs/common';
import { LoggerService } from '../logger.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProspectiveReview } from './entities/prospectiveReview.entity';
import { UsersModule } from 'src/users/users.module';
import { ProspectiveReviewController } from './prospectiveReview.controller';
import { ProspectiveReviewsService } from './prospectiveReview.service';

@Module({
  imports: [UsersModule, TypeOrmModule.forFeature([ProspectiveReview])],
  controllers: [ProspectiveReviewController],
  providers: [ProspectiveReviewsService, LoggerService],
  exports: [ProspectiveReviewsService],
})
export class ProspectiveReviewsModule{}
