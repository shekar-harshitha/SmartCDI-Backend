import { IsDefined, IsEmail, IsNotEmpty, IsPhoneNumber } from 'class-validator';

export class CreatePatientDto {
  @IsDefined()
  @IsNotEmpty()
  fullname: string;

  @IsDefined()
  @IsNotEmpty()
  firstName: string;

  @IsDefined()
  @IsNotEmpty()
  lastName: string;

  @IsDefined()
  @IsNotEmpty()
  dob: string;

  @IsDefined()
  @IsNotEmpty()
  pcpName: string;

  @IsDefined()
  @IsNotEmpty()
  pcpNpi: string;

  @IsDefined()
  @IsNotEmpty()
  providerName: string;

  @IsDefined()
  @IsNotEmpty()
  AWV: string;

  @IsDefined()
  @IsNotEmpty()
  assignedId: string;

  
}

export class PatientDetailDto {
  patientId: string;
  
  @IsDefined()
  orderBy: 'fullName' | 'AWV' = 'fullName';

  @IsDefined()
  order: 'asc' | 'desc' = 'asc';
}
