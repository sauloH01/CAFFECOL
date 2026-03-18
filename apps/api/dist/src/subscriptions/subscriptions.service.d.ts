import { PrismaService } from '../prisma/prisma.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
export declare class SubscriptionsService {
    private prisma;
    constructor(prisma: PrismaService);
    getPlans(): ({
        plan: "EXPLORER";
        priceCents: number;
        description: string;
    } | {
        plan: "ENTHUSIAST";
        priceCents: number;
        description: string;
    } | {
        plan: "CONNOISSEUR";
        priceCents: number;
        description: string;
    })[];
    createSubscription(userId: string, dto: CreateSubscriptionDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        status: import("@prisma/client").$Enums.SubscriptionStatus;
        plan: import("@prisma/client").$Enums.SubscriptionPlan;
        frequency: import("@prisma/client").$Enums.SubscriptionFrequency;
        stripeSubId: string | null;
        nextDelivery: Date | null;
    }>;
    getMySubscription(userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        status: import("@prisma/client").$Enums.SubscriptionStatus;
        plan: import("@prisma/client").$Enums.SubscriptionPlan;
        frequency: import("@prisma/client").$Enums.SubscriptionFrequency;
        stripeSubId: string | null;
        nextDelivery: Date | null;
    }>;
    updateSubscription(userId: string, dto: UpdateSubscriptionDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        status: import("@prisma/client").$Enums.SubscriptionStatus;
        plan: import("@prisma/client").$Enums.SubscriptionPlan;
        frequency: import("@prisma/client").$Enums.SubscriptionFrequency;
        stripeSubId: string | null;
        nextDelivery: Date | null;
    }>;
    pauseSubscription(userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        status: import("@prisma/client").$Enums.SubscriptionStatus;
        plan: import("@prisma/client").$Enums.SubscriptionPlan;
        frequency: import("@prisma/client").$Enums.SubscriptionFrequency;
        stripeSubId: string | null;
        nextDelivery: Date | null;
    }>;
    resumeSubscription(userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        status: import("@prisma/client").$Enums.SubscriptionStatus;
        plan: import("@prisma/client").$Enums.SubscriptionPlan;
        frequency: import("@prisma/client").$Enums.SubscriptionFrequency;
        stripeSubId: string | null;
        nextDelivery: Date | null;
    }>;
    cancelSubscription(userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        status: import("@prisma/client").$Enums.SubscriptionStatus;
        plan: import("@prisma/client").$Enums.SubscriptionPlan;
        frequency: import("@prisma/client").$Enums.SubscriptionFrequency;
        stripeSubId: string | null;
        nextDelivery: Date | null;
    }>;
}
