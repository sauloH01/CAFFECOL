import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOrderDto {
  @ApiProperty({
    example: 'address-uuid',
    description: 'ID de la dirección de envío',
  })
  @IsString()
  @IsNotEmpty()
  addressId: string;
}
