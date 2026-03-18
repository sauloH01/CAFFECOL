import { ProcessMethod, RoastLevel } from '@prisma/client';
export declare class CreateProductDto {
    name: string;
    description: string;
    originCountry: string;
    originRegion: string;
    producerId: string;
    variety?: string;
    stripePriceId: string;
    process: ProcessMethod;
    roastLevel: RoastLevel;
    flavorNotes: string[];
    scoreSca: number;
    priceCents: number;
    weightGrams: number;
    stockQuantity: number;
    imageUrl?: string;
    isActive?: boolean;
    harvestDate?: Date;
    latitude?: number;
    longitude?: number;
    sweetness?: number;
    acidity?: number;
    body?: number;
    bitterness?: number;
    aftertaste?: number;
}
