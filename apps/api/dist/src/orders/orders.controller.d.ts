import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import type { Request, Response } from 'express';
export declare class OrdersController {
    private ordersService;
    constructor(ordersService: OrdersService);
    createOrder(user: any, dto: CreateOrderDto): Promise<{
        order: {
            items: {
                id: string;
                priceCents: number;
                productId: string;
                quantity: number;
                grindType: string;
                orderId: string;
            }[];
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            addressId: string;
            status: import("@prisma/client").$Enums.OrderStatus;
            subtotalCents: number;
            shippingCents: number;
            totalCents: number;
            stripePaymentId: string | null;
            trackingNumber: string | null;
        };
        paymentIntentClientSecret: string | null;
    }>;
    getOrders(user: any): Promise<({
        address: {
            id: string;
            userId: string;
            country: string;
            street: string;
            city: string;
            state: string;
            postalCode: string;
            isDefault: boolean;
        };
        items: ({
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
            priceCents: number;
            productId: string;
            quantity: number;
            grindType: string;
            orderId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        addressId: string;
        status: import("@prisma/client").$Enums.OrderStatus;
        subtotalCents: number;
        shippingCents: number;
        totalCents: number;
        stripePaymentId: string | null;
        trackingNumber: string | null;
    })[]>;
    getOrderById(user: any, id: string): Promise<{
        address: {
            id: string;
            userId: string;
            country: string;
            street: string;
            city: string;
            state: string;
            postalCode: string;
            isDefault: boolean;
        };
        items: ({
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
            priceCents: number;
            productId: string;
            quantity: number;
            grindType: string;
            orderId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        addressId: string;
        status: import("@prisma/client").$Enums.OrderStatus;
        subtotalCents: number;
        shippingCents: number;
        totalCents: number;
        stripePaymentId: string | null;
        trackingNumber: string | null;
    }>;
    stripeWebhook(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    updateStatus(id: string, dto: UpdateOrderStatusDto): Promise<{
        address: {
            id: string;
            userId: string;
            country: string;
            street: string;
            city: string;
            state: string;
            postalCode: string;
            isDefault: boolean;
        };
        items: {
            id: string;
            priceCents: number;
            productId: string;
            quantity: number;
            grindType: string;
            orderId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        addressId: string;
        status: import("@prisma/client").$Enums.OrderStatus;
        subtotalCents: number;
        shippingCents: number;
        totalCents: number;
        stripePaymentId: string | null;
        trackingNumber: string | null;
    }>;
}
