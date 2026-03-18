import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import {
  SubscriptionPlan,
  SubscriptionFrequency,
  SubscriptionStatus,
} from '@prisma/client';

@Injectable()
export class SubscriptionsService {
  constructor(private prisma: PrismaService) {}

  getPlans() {
    return [
      {
        plan: SubscriptionPlan.EXPLORER,
        priceCents: 1900,
        description: '1 bolsa, café de especialidad',
      },
      {
        plan: SubscriptionPlan.ENTHUSIAST,
        priceCents: 2900,
        description: '2 bolsas, cafés premium',
      },
      {
        plan: SubscriptionPlan.CONNOISSEUR,
        priceCents: 4500,
        description: '2 bolsas, micro-lotes exclusivos',
      },
    ];
  }

  async createSubscription(userId: string, dto: CreateSubscriptionDto) {
    const active = await this.prisma.subscription.findFirst({
      where: { userId, status: 'ACTIVE' },
    });

    if (active) {
      throw new BadRequestException('Ya existe una suscripción activa');
    }

    const nextDelivery = new Date();
    if (dto.frequency === SubscriptionFrequency.WEEKLY) {
      nextDelivery.setDate(nextDelivery.getDate() + 7);
    } else if (dto.frequency === SubscriptionFrequency.BIWEEKLY) {
      nextDelivery.setDate(nextDelivery.getDate() + 14);
    } else {
      nextDelivery.setMonth(nextDelivery.getMonth() + 1);
    }

    return this.prisma.subscription.create({
      data: {
        userId,
        plan: dto.plan,
        frequency: dto.frequency,
        status: SubscriptionStatus.ACTIVE,
        stripeSubId: dto.stripeSubId,
        nextDelivery,
      },
    });
  }

  async getMySubscription(userId: string) {
    const sub = await this.prisma.subscription.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });

    if (!sub) {
      throw new NotFoundException('Suscripción no encontrada');
    }

    return sub;
  }

  async updateSubscription(userId: string, dto: UpdateSubscriptionDto) {
    const sub = await this.prisma.subscription.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
    if (!sub) {
      throw new NotFoundException('Suscripción no encontrada');
    }

    const nextDelivery = new Date();
    if (dto.frequency === SubscriptionFrequency.WEEKLY) {
      nextDelivery.setDate(nextDelivery.getDate() + 7);
    } else if (dto.frequency === SubscriptionFrequency.BIWEEKLY) {
      nextDelivery.setDate(nextDelivery.getDate() + 14);
    } else if (dto.frequency === SubscriptionFrequency.MONTHLY) {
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

  async pauseSubscription(userId: string) {
    const sub = await this.prisma.subscription.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
    if (!sub) {
      throw new NotFoundException('Suscripción no encontrada');
    }

    return this.prisma.subscription.update({
      where: { id: sub.id },
      data: { status: SubscriptionStatus.PAUSED },
    });
  }

  async resumeSubscription(userId: string) {
    const sub = await this.prisma.subscription.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
    if (!sub) {
      throw new NotFoundException('Suscripción no encontrada');
    }

    return this.prisma.subscription.update({
      where: { id: sub.id },
      data: { status: SubscriptionStatus.ACTIVE },
    });
  }

  async cancelSubscription(userId: string) {
    const sub = await this.prisma.subscription.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
    if (!sub) {
      throw new NotFoundException('Suscripción no encontrada');
    }

    return this.prisma.subscription.update({
      where: { id: sub.id },
      data: { status: SubscriptionStatus.CANCELLED },
    });
  }
}
