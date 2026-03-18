import { Module } from '@nestjs/common';
import { PaymentsWebhooksController } from './webhooks.controller';
import { OrdersModule } from '../orders/orders.module'; // Esto es lo que falta

@Module({
  imports: [OrdersModule], 
  controllers: [PaymentsWebhooksController],
})
export class PaymentsModule {}