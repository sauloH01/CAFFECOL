import { IsString, IsNotEmpty, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCartItemDto {
  @ApiProperty({ example: 'product-uuid', description: 'ID del producto' })
  @IsString()
  @IsNotEmpty()
  productId: string;

  @ApiProperty({ example: 1, description: 'Cantidad de producto' })
  @IsInt()
  @Min(1)
  quantity: number;

  @ApiProperty({ example: 'whole_bean', description: 'Tipo de molienda' })
  @IsString()
  @IsNotEmpty()
  grindType: string;
}
