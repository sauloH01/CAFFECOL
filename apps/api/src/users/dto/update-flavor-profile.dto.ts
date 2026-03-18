import { IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateFlavorProfileDto {
  @ApiProperty({
    description:
      'Perfil de sabor del usuario, valores 0-100 para sweetenss/acidity/body/bitterness',
    example: { sweetness: 75, acidity: 20, body: 65, bitterness: 40 },
  })
  @IsObject()
  flavorProfile: Record<string, number>;
}
