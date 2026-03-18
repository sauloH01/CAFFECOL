import { IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { OrderStatus } from '@prisma/client';

export class UpdateOrderStatusDto {
  @ApiProperty({ enum: Object.values(OrderStatus) })
  @IsEnum(OrderStatus)
  status: OrderStatus;
}
