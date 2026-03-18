import { IsString, IsNumber, IsOptional, IsEnum } from 'class-validator';

export enum TraceStage {
  HARVESTED = 'HARVESTED',
  PROCESSED = 'PROCESSED',
  ROASTED = 'ROASTED',
  PACKAGED = 'PACKAGED',
  SHIPPED = 'SHIPPED'
}

export class CreateTraceEventDto {
  @IsString()
  productId: string;

  @IsEnum(TraceStage)
  stage: TraceStage;

  @IsString()
  description: string;

  @IsString()
  location: string;

  @IsNumber()
  @IsOptional()
  latitude?: number;

  @IsNumber()
  @IsOptional()
  longitude?: number;
}