import { IsEmail, IsString } from 'class-validator';
//valida los datos al subir la referencia
export class SubirComprobanteDto {
  @IsString() referencia!: string; // referencia asociada al pago
  @IsEmail() correo!: string; // correo al que pertenece el comprobante
}