import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsNumber,
  Min,
  Max,
  IsEnum,
  IsUrl,
  IsArray,
  ArrayNotEmpty,
  ArrayUnique,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ProcessMethod, RoastLevel } from '@prisma/client';

export class CreateProductDto {
  @ApiProperty({ example: 'Colombian Dark Roast' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'Café de altura con notas de chocolate y caramelo' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 'Colombia' })
  @IsString()
  @IsNotEmpty()
  originCountry: string;

  @ApiProperty({ example: 'Antioquia' })
  @IsString()
  @IsNotEmpty()
  originRegion: string;

  @ApiProperty({ example: 'producer-id-uuid' })
  @IsString()
  @IsNotEmpty()
  producerId: string;

  @ApiProperty({ example: 'Caturra' })
  @IsString()
  @IsOptional()
  variety?: string;

  @ApiProperty({ example: 'price_1AbCdEfGh' })
  @IsString()
  @IsNotEmpty()
  stripePriceId: string;

  @ApiProperty({
    example: ProcessMethod.WASHED,
    enum: Object.values(ProcessMethod),
  })
  @IsEnum(ProcessMethod)
  process: ProcessMethod;

  @ApiProperty({ example: RoastLevel.MEDIUM, enum: Object.values(RoastLevel) })
  @IsEnum(RoastLevel)
  roastLevel: RoastLevel;

  @ApiProperty({ example: ['chocolate', 'caramelo'] })
  @IsArray()
  @ArrayNotEmpty()
  @ArrayUnique()
  flavorNotes: string[];

  @ApiProperty({ example: 86.5 })
  @IsNumber()
  @Min(0)
  @Max(100)
  scoreSca: number;

  @ApiProperty({ example: 1999, description: 'Precio en centavos' })
  @IsNumber()
  @Min(0)
  priceCents: number;

  @ApiProperty({ example: 340, description: 'Peso en gramos' })
  @IsNumber()
  @Min(0)
  weightGrams: number;

  @ApiProperty({ example: 25 })
  @IsNumber()
  @Min(0)
  stockQuantity: number;

  @ApiProperty({
    example: 'https://cdn.example.com/coffee.png',
    required: false,
  })
  @IsOptional()
  @IsUrl()
  imageUrl?: string;

  @ApiProperty({ example: true, required: false })
  @IsOptional()
  isActive?: boolean;

  @ApiProperty({ example: '2025-04-01T00:00:00.000Z', required: false })
  @IsOptional()
  harvestDate?: Date;

  @ApiProperty({ example: 2.12345678, required: false })
  @IsOptional()
  @IsNumber()
  latitude?: number;

  @ApiProperty({ example: -75.12345678, required: false })
  @IsOptional()
  @IsNumber()
  longitude?: number;

  @ApiProperty({ example: 0.72, required: false, description: '0-1 decimal' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(1)
  sweetness?: number;

  @ApiProperty({ example: 0.44, required: false, description: '0-1 decimal' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(1)
  acidity?: number;

  @ApiProperty({ example: 0.62, required: false, description: '0-1 decimal' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(1)
  body?: number;

  @ApiProperty({ example: 0.28, required: false, description: '0-1 decimal' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(1)
  bitterness?: number;

  @ApiProperty({ example: 0.2, required: false, description: '0-1 decimal' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(1)
  aftertaste?: number;
}
