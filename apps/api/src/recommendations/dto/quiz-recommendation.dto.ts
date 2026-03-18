import {
  IsInt,
  Min,
  Max,
  IsArray,
  ArrayNotEmpty,
  IsString,
  IsIn,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class QuizRecommendationDto {
  @ApiProperty({ example: 7, description: 'Dulzura 1-10' })
  @IsInt()
  @Min(1)
  @Max(10)
  sweetness: number;

  @ApiProperty({ example: 5, description: 'Acidez 1-10' })
  @IsInt()
  @Min(1)
  @Max(10)
  acidity: number;

  @ApiProperty({ example: 6, description: 'Cuerpo 1-10' })
  @IsInt()
  @Min(1)
  @Max(10)
  body: number;

  @ApiProperty({ example: 3, description: 'Amargor 1-10' })
  @IsInt()
  @Min(1)
  @Max(10)
  bitterness: number;

  @ApiProperty({ example: ['Colombia', 'Ethiopia'] })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  preferredOrigins: string[];

  @ApiProperty({ example: ['WASHED', 'NATURAL'] })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  preferredProcesses: string[];

  @ApiProperty({ example: ['Chocolate', 'Cítricos'] })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  flavorNotes: string[];
}
