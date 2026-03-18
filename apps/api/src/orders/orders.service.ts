import {
  Injectable,
  BadRequestException,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import Stripe from 'stripe';

@Injectable()
export class OrdersService {
  private stripe: Stripe;

  constructor(private prisma: PrismaService) {
    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
      apiVersion: '2026-02-25.clover',
    });
  }

  private calculateShipping(subtotal: number) {
    return subtotal > 5000 ? 0 : 599;
  }

  async createOrder(userId: string, payload: CreateOrderDto) {
    const cartItems = await this.prisma.cartItem.findMany({
      where: { userId },
      include: { product: true },
    });

    if (cartItems.length === 0) {
      throw new BadRequestException('El carrito está vacío');
    }

    const address = await this.prisma.address.findUnique({
      where: { id: payload.addressId },
    });

    if (!address || address.userId !== userId) {
      throw new BadRequestException('Dirección inválida');
    }

    const subtotal = cartItems.reduce(
      (sum, item) => sum + item.quantity * item.product.priceCents,
      0,
    );
    const shipping = this.calculateShipping(subtotal);
    const total = subtotal + shipping;

    const paymentIntent = await this.stripe.paymentIntents.create({
      amount: total,
      currency: 'usd',
      metadata: {
        userId,
      },
      automatic_payment_methods: { enabled: true },
    });

    const order = await this.prisma.order.create({
      data: {
        userId,
        addressId: payload.addressId,
        status: 'PENDING',
        subtotalCents: subtotal,
        shippingCents: shipping,
        totalCents: total,
        stripePaymentId: paymentIntent.id,
        items: {
          create: cartItems.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            priceCents: item.product.priceCents,
            grindType: item.grindType,
          })),
        },
      },
      include: {
        items: true,
      },
    });

    await this.prisma.cartItem.deleteMany({ where: { userId } });

    return {
      order,
      paymentIntentClientSecret: paymentIntent.client_secret,
    };
  }

  async findOrders(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: {
        items: { include: { product: true } },
        address: true,
      },
    });
  }

  async findOneByStripePaymentId(stripePaymentId: string) {
    return this.prisma.order.findFirst({
      where: { stripePaymentId },
      include: {
        items: { include: { product: true } },
        address: true,
      },
    });
  }

  async findOrderById(userId: string, orderId: string) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: {
        items: { include: { product: true } },
        address: true,
      },
    });

    if (!order) {
      throw new NotFoundException('Orden no encontrada');
    }

    if (order.userId !== userId) {
      throw new ForbiddenException('Acceso denegado a esta orden');
    }

    return order;
  }

  async updateOrderStatus(orderId: string, dto: UpdateOrderStatusDto) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
    });
    if (!order) {
      throw new NotFoundException('Orden no encontrada');
    }

    return this.prisma.order.update({
      where: { id: orderId },
      data: {
        status: dto.status,
      },
      include: {
        items: true,
        address: true,
      },
    });
  }

  async processStripeEvent(event: Stripe.Event) {
    const paymentIntent = event.data.object as Stripe.PaymentIntent;
    const stripePaymentId = paymentIntent.id;
    if (!stripePaymentId) {
      return;
    }

    const order = await this.prisma.order.findFirst({
      where: { stripePaymentId },
    });

    if (!order) {
      return;
    }

    let status: 'PAID' | 'CANCELLED' | null = null;

    if (event.type === 'payment_intent.succeeded') {
      status = 'PAID';
    } else if (event.type === 'payment_intent.payment_failed') {
      status = 'CANCELLED';
    }

    if (status) {
      await this.prisma.order.update({
        where: { id: order.id },
        data: { status: { set: status } },
      });
    }
  }
}

