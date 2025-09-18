import { IsEmail, IsNotEmpty, IsString, Length } from 'class-validator';

export class CreateFornecedorDto {
  @IsNotEmpty()
  @IsString()
  company_name: string;

  @IsNotEmpty()
  @IsString()
  @Length(14, 14, { message: 'CNPJ deve ter 14 caracteres' })
  cnpj: string;

  @IsNotEmpty()
  @IsString()
  contact_name: string;

  @IsNotEmpty()
  @IsEmail()
  contact_email: string;
}
