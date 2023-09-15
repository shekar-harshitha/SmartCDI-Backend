import { IsDefined, IsNotEmpty} from 'class-validator';

export class UpdatePRDto {
  @IsDefined()
  @IsNotEmpty()
  providerConfirmation: string;

  providerNotes: string;

  updatedBy: string;
}
