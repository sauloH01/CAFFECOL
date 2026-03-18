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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsWebhooksController = void 0;
const common_1 = require("@nestjs/common");
const stripe_1 = __importDefault(require("stripe"));
const orders_service_1 = require("../orders/orders.service");
let PaymentsWebhooksController = class PaymentsWebhooksController {
    ordersService;
    constructor(ordersService) {
        this.ordersService = ordersService;
    }
    async stripeWebhook(req, res) {
        const signature = req.headers['stripe-signature'];
        const payload = req.body;
        const secret = process.env.STRIPE_WEBHOOK_SECRET;
        if (!secret) {
            console.error('Stripe webhook secret no configurado');
            return res.status(500).send('Stripe webhook secret no configurado');
        }
        if (!signature) {
            console.error('Stripe stripe-signature header faltante');
            return res.status(400).send('Header stripe-signature faltante');
        }
        const stripe = new stripe_1.default(process.env.STRIPE_SECRET_KEY || '', {
            apiVersion: '2025-01-27',
        });
        let event;
        try {
            event = stripe.webhooks.constructEvent(payload, signature, secret);
        }
        catch (err) {
            console.error('Error de validación de webhook Stripe', err);
            return res.status(400).send(`Error de webhook Stripe: ${err.message}`);
        }
        if (event.type === 'checkout.session.completed') {
            const session = event.data.object;
            const paymentIntentId = session.payment_intent;
            if (!paymentIntentId) {
                console.warn('checkout.session.completed sin payment_intent');
                return res.json({ received: true });
            }
            const order = await this.ordersService.findOneByStripePaymentId(paymentIntentId);
            if (!order) {
                console.warn('Orden no encontrada para payment intent', paymentIntentId);
                return res.json({ received: true });
            }
            await this.ordersService.updateOrderStatus(order.id, { status: 'PAID' });
            console.log(`✅ Orden ${order.id} pagada con éxito - Origen: Suroccidente`);
        }
        return res.json({ received: true });
    }
};
exports.PaymentsWebhooksController = PaymentsWebhooksController;
__decorate([
    (0, common_1.Post)('webhooks/stripe'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], PaymentsWebhooksController.prototype, "stripeWebhook", null);
exports.PaymentsWebhooksController = PaymentsWebhooksController = __decorate([
    (0, common_1.Controller)('payments'),
    __metadata("design:paramtypes", [orders_service_1.OrdersService])
], PaymentsWebhooksController);
//# sourceMappingURL=webhooks.controller.js.map