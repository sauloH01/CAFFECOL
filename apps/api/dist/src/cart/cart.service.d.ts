import { PrismaService } from '../prisma/prisma.service';
import { CreateCartItemDto } from './dto/create-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
export declare class CartService {
    private prisma;
    constructor(prisma: PrismaService);
    getCart(userId: string): Promise<({
        product: {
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
        };
    } & {
        id: string;
        createdAt: Date;
        userId: string;
        productId: string;
        quantity: number;
        grindType: string;
    })[]>;
    addItem(userId: string, payload: CreateCartItemDto): Promise<{
        product: {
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
        };
    } & {
        id: string;
        createdAt: Date;
        userId: string;
        productId: string;
        quantity: number;
        grindType: string;
    }>;
    updateItem(userId: string, itemId: string, payload: UpdateCartItemDto): Promise<{
        product: {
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
        };
    } & {
        id: string;
        createdAt: Date;
        userId: string;
        productId: string;
        quantity: number;
        grindType: string;
    }>;
    removeItem(userId: string, itemId: string): Promise<{
        success: boolean;
    }>;
    clearCart(userId: string): Promise<{
        success: boolean;
    }>;
}
