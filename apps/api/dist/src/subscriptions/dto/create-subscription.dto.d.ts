import { SubscriptionPlan, SubscriptionFrequency } from '@prisma/client';
export declare class CreateSubscriptionDto {
    plan: SubscriptionPlan;
    frequency: SubscriptionFrequency;
    stripeSubId: string;
}
