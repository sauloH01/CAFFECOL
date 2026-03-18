import { ProcessMethod, RoastLevel } from '@prisma/client';
declare const sortOptions: readonly ["price", "scoreSca", "createdAt"];
export declare class GetProductsQueryDto {
    page?: number;
    limit?: number;
    origin?: string;
    originRegion?: string;
    process?: ProcessMethod;
    roast?: RoastLevel;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: (typeof sortOptions)[number];
    order?: 'asc' | 'desc';
}
export {};
