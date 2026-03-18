import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { SubscriptionPlan, SubscriptionFrequency } from '@prisma/client';

export class CreateSubscriptionDto {
  @ApiProperty({ enum: Object.values(SubscriptionPlan) })
  @IsEnum(SubscriptionPlan)
  plan: SubscriptionPlan;

  @ApiProperty({ enum: Object.values(SubscriptionFrequency) })
  @IsEnum(SubscriptionFrequency)
  frequency: SubscriptionFrequency;

  @ApiProperty({ example: 'stripe-sub-id' })
  @IsString()
  @IsNotEmpty()
  stripeSubId: string;
}
