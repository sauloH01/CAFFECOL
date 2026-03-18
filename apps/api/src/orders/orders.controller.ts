import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Patch,
  UseGuards,
  Req,
  Res,
  HttpCode,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiBody,
} from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import type { Request, Response } from 'express';
import Stripe from 'stripe';

@ApiTags('Orders')
@Controller('orders')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT-auth')
export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  @Post()
  @ApiOperation({
    summary: 'Crear orden desde carrito + crear PaymentIntent Stripe',
  })
  @ApiResponse({ status: 201, description: 'Orden creada con client secret' })
  createOrder(@CurrentUser() user: any, @Body() dto: CreateOrderDto) {
    return this.ordersService.createOrder(user.id, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar órdenes del usuario autenticado' })
  @ApiResponse({ status: 200, description: 'Órdenes retornadas' })
  getOrders(@CurrentUser() user: any) {
    return this.ordersService.findOrders(user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Detalle de una orden del usuario' })
  @ApiResponse({ status: 200, description: 'Detalle retornado' })
  getOrderById(@CurrentUser() user: any, @Param('id') id: string) {
    return this.ordersService.findOrderById(user.id, id);
  }

  @Post('/webhooks/stripe')
  @HttpCode(200)
  @ApiOperation({ summary: 'Stripe webhook: actualiza estado de orden cuando cambia el pago' })
  @ApiResponse({ status: 200, description: 'Webhook procesado' })
  async stripeWebhook(@Req() req: Request, @Res() res: Response) {
    const stripeSignature = req.headers['stripe-signature'];
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!webhookSecret) {
      return res.status(500).send('Stripe webhook secret no configurado');
    }
    if (!stripeSignature) {
      return res.status(400).send('Falta Stripe signature en headers');
    }

    let event: Stripe.Event;
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
      apiVersion: '2026-02-25.clover',
    });

    try {
      event = stripe.webhooks.constructEvent(req.body as Buffer, stripeSignature as string, webhookSecret);
    } catch (err) {
      console.error('Stripe webhook signature error', err);
      return res.status(400).send(`Webhook Error: ${(err as Error).message}`);
    }

    try {
      await this.ordersService.processStripeEvent(event);
      return res.json({ received: true });
    } catch (err) {
      console.error('Error processing stripe event', err);
      return res.status(500).send('Error al procesar evento Stripe');
    }
  }

  @Patch(':id/status')
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Actualizar estado de orden (ADMIN)' })
  @ApiResponse({ status: 200, description: 'Estado actualizado' })
  updateStatus(@Param('id') id: string, @Body() dto: UpdateOrderStatusDto) {
    return this.ordersService.updateOrderStatus(id, dto);
  }
}
