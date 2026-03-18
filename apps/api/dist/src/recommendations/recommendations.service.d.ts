import { PrismaService } from '../prisma/prisma.service';
import { QuizRecommendationDto } from './dto/quiz-recommendation.dto';
export declare class RecommendationsService {
    private prisma;
    constructor(prisma: PrismaService);
    private cosineSimilarity;
    saveProfile(userId: string, dto: QuizRecommendationDto): Promise<{
        readonly sweetness: number;
        readonly acidity: number;
        readonly body: number;
        readonly bitterness: number;
        readonly preferredOrigins: string[];
        readonly preferredProcesses: string[];
        readonly flavorNotes: string[];
    }>;
    getRecommendations(userId: string): Promise<any[]>;
    getRecommendationsByProfile(dto: QuizRecommendationDto): Promise<any[]>;
    getFeaturedRecommendations(): Promise<({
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
    private rankProductsByProfile;
}
