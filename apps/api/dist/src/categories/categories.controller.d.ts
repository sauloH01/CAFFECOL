import { CategoriesService } from './categories.service';
export declare class CategoriesController {
    private categoriesService;
    constructor(categoriesService: CategoriesService);
    findAll(): Promise<{
        id: string;
        name: string;
        slug: string;
        parentId: string | null;
    }[]>;
    findProductsByCategorySlug(slug: string): Promise<({
        producer: {
            id: string;
            createdAt: Date;
            latitude: import("@prisma/client/runtime/library").Decimal | null;
            longitude: import("@prisma/client/runtime/library").Decimal | null;
            userId: string;
            farmName: string;
            country: string;
            region: string;
            altitudeMasl: number | null;
            certifications: string[];
            story: string | null;
            photoUrl: string | null;
            foundedYear: number | null;
            totalHectares: import("@prisma/client/runtime/library").Decimal | null;
        };
    } & {
        id: string;
        producerId: string;
        name: string;
        description: string | null;
        originCountry: string;
        originRegion: string;
        variety: string | null;
        stripePriceId: string | null;
        process: import("@prisma/client").$Enums.ProcessMethod;
        roastLevel: import("@prisma/client").$Enums.RoastLevel;
        flavorNotes: string[];
        scoreSca: import("@prisma/client/runtime/library").Decimal | null;
        priceCents: number;
        weightGrams: number;
        stockQuantity: number;
        imageUrl: string | null;
        isActive: boolean;
        harvestDate: Date | null;
        createdAt: Date;
        updatedAt: Date;
        latitude: import("@prisma/client/runtime/library").Decimal | null;
        longitude: import("@prisma/client/runtime/library").Decimal | null;
        sweetness: import("@prisma/client/runtime/library").Decimal | null;
        acidity: import("@prisma/client/runtime/library").Decimal | null;
        body: import("@prisma/client/runtime/library").Decimal | null;
        bitterness: import("@prisma/client/runtime/library").Decimal | null;
        aftertaste: import("@prisma/client/runtime/library").Decimal | null;
    })[]>;
}
