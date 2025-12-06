import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateComentarioDto {
  @IsNumber()
  usuarioId: number;

  @IsNumber()
  lugarId: number;

  @IsString()
  @IsNotEmpty()
  texto: string;
}
