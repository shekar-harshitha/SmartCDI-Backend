import { IsDefined, IsNotEmpty, IsNumber } from 'class-validator';

export class CreateVitalDto {
  @IsDefined()
  @IsNotEmpty()
  dos: Date;

  @IsDefined()
  @IsNotEmpty()
  @IsNumber()
  hr: number;

  @IsDefined()
  @IsNotEmpty()
  bp: string;

  @IsDefined()
  @IsNotEmpty()
  @IsNumber()
  height: number;

  @IsDefined()
  @IsNotEmpty()
  @IsNumber()
  weight: number;

  bmi: number;

  current: string;

  @IsDefined()
  @IsNotEmpty()
  patientId: string;

  createdBy: string;
}