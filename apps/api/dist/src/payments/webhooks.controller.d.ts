import type { Request, Response } from 'express';
import { OrdersService } from '../orders/orders.service';
export declare class PaymentsWebhooksController {
    private ordersService;
    constructor(ordersService: OrdersService);
    stripeWebhook(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
