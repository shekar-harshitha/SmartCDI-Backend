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
  dob: Date;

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
  AWV: Date;

  @IsDefined()
  @IsNotEmpty()
  assignedId: string;

}

export class PatientDetailDto {
  patientId: string;
  orderBy: string;
  order: string;
}

export class UpdatePatientDto {
  id: string;
  pcpNpi: string;
  assignedId: string
  status: string;
}