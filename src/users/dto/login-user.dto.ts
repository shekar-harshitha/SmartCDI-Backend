import { IsDefined, IsNotEmpty } from 'class-validator';

export class LoginUserDto {
  @IsDefined()
  @IsNotEmpty()
  username: string;

  @IsDefined()
  @IsNotEmpty()
  password: string;
}
