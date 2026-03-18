import {
  IsOptional,
  IsString,
  IsIn,
  IsInt,
  Min,
  Max,
  IsNumber,
  IsNumberString,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { ProcessMethod, RoastLevel } from '@prisma/client';

const sortOptions = ['price', 'scoreSca', 'createdAt'] as const;

export class GetProductsQueryDto {
  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ example: 12 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 12;

  @ApiPropertyOptional({ example: 'Colombia' })
  @IsOptional()
  @IsString()
  origin?: string;

  @ApiPropertyOptional({ example: 'Suroccidente' })
  @IsOptional()
  @IsString()
  originRegion?: string;

  @ApiPropertyOptional({
    example: 'WASHED',
    enum: Object.values(ProcessMethod),
  })
  @IsOptional()
  @IsIn(Object.values(ProcessMethod))
  process?: ProcessMethod;

  @ApiPropertyOptional({ example: 'MEDIUM', enum: Object.values(RoastLevel) })
  @IsOptional()
  @IsIn(Object.values(RoastLevel))
  roast?: RoastLevel;

  @ApiPropertyOptional({ example: 'chocolate' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ example: 1000, description: 'Valor en centavos' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  minPrice?: number;

  @ApiPropertyOptional({ example: 5000, description: 'Valor en centavos' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  maxPrice?: number;

  @ApiPropertyOptional({ example: 'price', enum: sortOptions })
  @IsOptional()
  @IsIn(sortOptions)
  sortBy?: (typeof sortOptions)[number] = 'createdAt';

  @ApiPropertyOptional({ example: 'desc', enum: ['asc', 'desc'] })
  @IsOptional()
  @IsIn(['asc', 'desc'])
  order?: 'asc' | 'desc' = 'desc';
}
