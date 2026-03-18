import { SubscriptionsService } from './subscriptions.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
export declare class SubscriptionsController {
    private subscriptionsService;
    constructor(subscriptionsService: SubscriptionsService);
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
    create(user: any, dto: CreateSubscriptionDto): Promise<{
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
    getMe(user: any): Promise<{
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
    updateMe(user: any, dto: UpdateSubscriptionDto): Promise<{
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
    pause(user: any): Promise<{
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
    resume(user: any): Promise<{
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
    cancel(user: any): Promise<{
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
