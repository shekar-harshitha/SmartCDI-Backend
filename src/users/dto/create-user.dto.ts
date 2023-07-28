import { IsDefined, IsEmail, IsNotEmpty, IsPhoneNumber } from 'class-validator';

export class CreateUserDto {
  @IsDefined()
  @IsNotEmpty()
  username: string;

  @IsDefined()
  @IsNotEmpty()
  password: string;

  @IsDefined()
  @IsNotEmpty()
  firstName: string;

  @IsDefined()
  @IsNotEmpty()
  lastName: string;

  @IsDefined()
  @IsNotEmpty()
  uniqueId: string;

  @IsEmail()
  @IsDefined()
  @IsNotEmpty()
  email: string;

  @IsPhoneNumber('US')
  @IsDefined()
  @IsNotEmpty()
  phone: string;

  role: string;
}
