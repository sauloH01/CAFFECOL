import { IsEnum, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { SubscriptionPlan, SubscriptionFrequency } from '@prisma/client';

export class UpdateSubscriptionDto {
  @ApiPropertyOptional({ enum: Object.values(SubscriptionPlan) })
  @IsOptional()
  @IsEnum(SubscriptionPlan)
  plan?: SubscriptionPlan;

  @ApiPropertyOptional({ enum: Object.values(SubscriptionFrequency) })
  @IsOptional()
  @IsEnum(SubscriptionFrequency)
  frequency?: SubscriptionFrequency;
}
