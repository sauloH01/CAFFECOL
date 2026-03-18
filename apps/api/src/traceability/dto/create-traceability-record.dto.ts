import {
  IsString,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsUrl,
  IsNumber,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TraceabilityStage } from '@prisma/client';

export class CreateTraceabilityRecordDto {
  @ApiProperty({ enum: Object.values(TraceabilityStage) })
  @IsEnum(TraceabilityStage)
  stage: TraceabilityStage;

  @ApiProperty({ example: 'Cosecha realizada con trazabilidad total' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 'Hacienda El Paraíso' })
  @IsString()
  @IsNotEmpty()
  location: string;

  @ApiProperty({ example: 6.2442, required: false })
  @IsOptional()
  @IsNumber()
  latitude?: number;

  @ApiProperty({ example: -75.5812, required: false })
  @IsOptional()
  @IsNumber()
  longitude?: number;

  @ApiProperty({ example: '2025-04-01T00:00:00.000Z' })
  @IsString()
  @IsNotEmpty()
  timestamp: string;

  @ApiProperty({ example: 'https://example.com/photo.jpg', required: false })
  @IsOptional()
  @IsUrl()
  photoUrl?: string;

  @ApiProperty({ example: 'tx123hash...,', required: false })
  @IsOptional()
  @IsString()
  blockchainHash?: string;
}
