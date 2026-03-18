import { IsInt, Min, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateCartItemDto {
  @ApiPropertyOptional({ example: 2, description: 'Cantidad actualizada' })
  @IsOptional()
  @IsInt()
  @Min(1)
  quantity?: number;
}
