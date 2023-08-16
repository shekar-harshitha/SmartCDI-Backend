import { IsDefined, IsNotEmpty, IsNumber } from 'class-validator';

export class CreateMedicationDto {
  @IsDefined()
  @IsNotEmpty()
  name: string;

  @IsDefined()
  @IsNotEmpty()
  strength: string;

  @IsDefined()
  @IsNotEmpty()
  route: string;

  @IsDefined()
  @IsNotEmpty()
  frequency: string;

  current: string;

  ammended: string;

  @IsDefined()
  @IsNotEmpty()
  patientId: string;

  createdBy: string;
}