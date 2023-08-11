import { IsDefined, IsNotEmpty, IsNumber } from 'class-validator';

export class CreateVitalDto {
  @IsDefined()
  @IsNotEmpty()
  dos: string;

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

  phase: string;

  current: string;

  @IsDefined()
  @IsNotEmpty()
  patientId: string;

  createdBy: string;

  assignedId: string;
}