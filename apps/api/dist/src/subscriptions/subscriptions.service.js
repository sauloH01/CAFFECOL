"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubscriptionsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let SubscriptionsService = class SubscriptionsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    getPlans() {
        return [
            {
                plan: client_1.SubscriptionPlan.EXPLORER,
                priceCents: 1900,
                description: '1 bolsa, café de especialidad',
            },
            {
                plan: client_1.SubscriptionPlan.ENTHUSIAST,
                priceCents: 2900,
                description: '2 bolsas, cafés premium',
            },
            {
                plan: client_1.SubscriptionPlan.CONNOISSEUR,
                priceCents: 4500,
                description: '2 bolsas, micro-lotes exclusivos',
            },
        ];
    }
    async createSubscription(userId, dto) {
        const active = await this.prisma.subscription.findFirst({
            where: { userId, status: 'ACTIVE' },
        });
        if (active) {
            throw new common_1.BadRequestException('Ya existe una suscripción activa');
        }
        const nextDelivery = new Date();
        if (dto.frequency === client_1.SubscriptionFrequency.WEEKLY) {
            nextDelivery.setDate(nextDelivery.getDate() + 7);
        }
        else if (dto.frequency === client_1.SubscriptionFrequency.BIWEEKLY) {
            nextDelivery.setDate(nextDelivery.getDate() + 14);
        }
        else {
            nextDelivery.setMonth(nextDelivery.getMonth() + 1);
        }
        return this.prisma.subscription.create({
            data: {
                userId,
                plan: dto.plan,
                frequency: dto.frequency,
                status: client_1.SubscriptionStatus.ACTIVE,
                stripeSubId: dto.stripeSubId,
                nextDelivery,
            },
        });
    }
    async getMySubscription(userId) {
        const sub = await this.prisma.subscription.findFirst({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
        if (!sub) {
            throw new common_1.NotFoundException('Suscripción no encontrada');
        }
        return sub;
    }
    async updateSubscription(userId, dto) {
        const sub = await this.prisma.subscription.findFirst({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
        if (!sub) {
            throw new common_1.NotFoundException('Suscripción no encontrada');
        }
        const nextDelivery = new Date();
        if (dto.frequency === client_1.SubscriptionFrequency.WEEKLY) {
            nextDelivery.setDate(nextDelivery.getDate() + 7);
        }
        else if (dto.frequency === client_1.SubscriptionFrequency.BIWEEKLY) {
            nextDelivery.setDate(nextDelivery.getDate() + 14);
        }
        else if (dto.frequency === client_1.SubscriptionFrequency.MONTHLY) {
            nextDelivery.setMonth(nextDelivery.getMonth() + 1);
        }
        return this.prisma.subscription.update({
            where: { id: sub.id },
            data: {
                plan: dto.plan ?? sub.plan,
                frequency: dto.frequency ?? sub.frequency,
                nextDelivery: dto.frequency ? nextDelivery : sub.nextDelivery,
            },
        });
    }
    async pauseSubscription(userId) {
        const sub = await this.prisma.subscription.findFirst({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
        if (!sub) {
            throw new common_1.NotFoundException('Suscripción no encontrada');
        }
        return this.prisma.subscription.update({
            where: { id: sub.id },
            data: { status: client_1.SubscriptionStatus.PAUSED },
        });
    }
    async resumeSubscription(userId) {
        const sub = await this.prisma.subscription.findFirst({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
        if (!sub) {
            throw new common_1.NotFoundException('Suscripción no encontrada');
        }
        return this.prisma.subscription.update({
            where: { id: sub.id },
            data: { status: client_1.SubscriptionStatus.ACTIVE },
        });
    }
    async cancelSubscription(userId) {
        const sub = await this.prisma.subscription.findFirst({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
        if (!sub) {
            throw new common_1.NotFoundException('Suscripción no encontrada');
        }
        return this.prisma.subscription.update({
            where: { id: sub.id },
            data: { status: client_1.SubscriptionStatus.CANCELLED },
        });
    }
};
exports.SubscriptionsService = SubscriptionsService;
exports.SubscriptionsService = SubscriptionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SubscriptionsService);
//# sourceMappingURL=subscriptions.service.js.map