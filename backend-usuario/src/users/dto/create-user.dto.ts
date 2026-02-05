import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  Matches,
  IsAlphanumeric,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    description: 'Nome completo do usuário',
    example: 'Eldo Marcolino',
  })
  @IsString()
  @IsNotEmpty({ message: 'O nome é obrigatório' })
  @Matches(/^[a-zA-Z\s]*$/, { message: 'Nome deve conter apenas letras' })
  nome: string;

  @ApiProperty({ description: 'Email válido', example: 'maria@email.com' })
  @IsNotEmpty({ message: 'O email é obrigatório' })
  @IsEmail({}, { message: 'Email inválido' })
  email: string;

  @ApiProperty({ description: 'Matrícula (apenas números)', example: '123456' })
  @IsNotEmpty({ message: 'A matrícula é obrigatória' })
  @Matches(/^[0-9]*$/, { message: 'Matrícula deve conter apenas números' })
  matricula: string;

  @ApiProperty({
    description: 'Senha alfanumérica de 6 dígitos',
    example: 'senha1',
  })
  @IsNotEmpty({ message: 'A senha é obrigatória' })
  @IsAlphanumeric()
  @MinLength(6, { message: 'A senha deve ter no mínimo 6 caracteres' })
  senha: string;
}
