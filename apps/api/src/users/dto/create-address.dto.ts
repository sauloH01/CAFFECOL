import { IsString, IsNotEmpty, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAddressDto {
  @ApiProperty({ example: 'Calle 123', description: 'Calle y número' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(250)
  street: string;

  @ApiProperty({ example: 'Medellín', description: 'Ciudad' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  city: string;

  @ApiProperty({ example: 'Antioquia', description: 'Departamento/Estado' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  state: string;

  @ApiProperty({ example: 'Colombia', description: 'País' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  country: string;

  @ApiProperty({ example: '050001', description: 'Código postal' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  postalCode: string;

  @ApiProperty({
    example: false,
    description: 'Indica si es la dirección por defecto',
  })
  @IsNotEmpty()
  isDefault: boolean;
}
