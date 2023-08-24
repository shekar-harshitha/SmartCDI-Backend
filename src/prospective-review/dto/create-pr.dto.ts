import { IsDefined, IsNotEmpty, IsNumber } from 'class-validator';

export class CreatePRDto {
  @IsDefined()
  @IsNotEmpty()
  icdCode: string;

  @IsDefined()
  @IsNotEmpty()
  diagnosticStatement: string;

  @IsDefined()
  @IsNotEmpty()
  hccV24: string;

  @IsDefined()
  @IsNotEmpty()
  hccV28: string;
  
  supportDocument: string;

  providerConfirmation: Boolean;

  providerNotes: string;

  @IsDefined()
  @IsNotEmpty()
  patientId: string;

  createdBy: string;

  updatedBy: string;
}