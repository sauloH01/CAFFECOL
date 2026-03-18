import { Controller, Post, Req, Res, HttpCode } from '@nestjs/common';
import type { Request, Response } from 'express'; // El tipo explícito que arregla el error TS1272
import Stripe from 'stripe';
import { OrdersService } from '../orders/orders.service';

@Controller('payments')
export class PaymentsWebhooksController {
  constructor(private ordersService: OrdersService) {}

  @Post('webhooks/stripe')
  @HttpCode(200)
  async stripeWebhook(@Req() req: Request, @Res() res: Response) {
    const signature = req.headers['stripe-signature'];
    const payload = req.body as Buffer | string;
    const secret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!secret) {
      console.error('Stripe webhook secret no configurado');
      return res.status(500).send('Stripe webhook secret no configurado');
    }

    if (!signature) {
      console.error('Stripe stripe-signature header faltante');
      return res.status(400).send('Header stripe-signature faltante');
    }

    // Mantenemos la versión de API que ya tenías configurada
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
      apiVersion: '2025-01-27' as any, 
    });

    let event: Stripe.Event;

    try {
      // Validamos que el evento venga realmente de Stripe
      event = stripe.webhooks.constructEvent(
        payload, 
        signature as string, 
        secret
      );
    } catch (err) {
      console.error('Error de validación de webhook Stripe', err);
      return res.status(400).send(`Error de webhook Stripe: ${(err as Error).message}`);
    }

    // LÓGICA COMERCIAL: Solo si el pago fue exitoso
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;
      const paymentIntentId = session.payment_intent as string;
      
      if (!paymentIntentId) {
        console.warn('checkout.session.completed sin payment_intent');
        return res.json({ received: true });
      }

      // Buscamos la orden en Neon DB
      const order = await this.ordersService.findOneByStripePaymentId(paymentIntentId);
      
      if (!order) {
        console.warn('Orden no encontrada para payment intent', paymentIntentId);
        return res.json({ received: true });
      }

      // Actualizamos a PAID (Pagada)
      await this.ordersService.updateOrderStatus(order.id, { status: 'PAID' });
      console.log(`✅ Orden ${order.id} pagada con éxito - Origen: Suroccidente`);
    }

    return res.json({ received: true });
  }
}