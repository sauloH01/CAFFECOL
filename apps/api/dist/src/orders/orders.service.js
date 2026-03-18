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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const stripe_1 = __importDefault(require("stripe"));
let OrdersService = class OrdersService {
    prisma;
    stripe;
    constructor(prisma) {
        this.prisma = prisma;
        this.stripe = new stripe_1.default(process.env.STRIPE_SECRET_KEY || '', {
            apiVersion: '2026-02-25.clover',
        });
    }
    calculateShipping(subtotal) {
        return subtotal > 5000 ? 0 : 599;
    }
    async createOrder(userId, payload) {
        const cartItems = await this.prisma.cartItem.findMany({
            where: { userId },
            include: { product: true },
        });
        if (cartItems.length === 0) {
            throw new common_1.BadRequestException('El carrito está vacío');
        }
        const address = await this.prisma.address.findUnique({
            where: { id: payload.addressId },
        });
        if (!address || address.userId !== userId) {
            throw new common_1.BadRequestException('Dirección inválida');
        }
        const subtotal = cartItems.reduce((sum, item) => sum + item.quantity * item.product.priceCents, 0);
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
    async findOrders(userId) {
        return this.prisma.order.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            include: {
                items: { include: { product: true } },
                address: true,
            },
        });
    }
    async findOneByStripePaymentId(stripePaymentId) {
        return this.prisma.order.findFirst({
            where: { stripePaymentId },
            include: {
                items: { include: { product: true } },
                address: true,
            },
        });
    }
    async findOrderById(userId, orderId) {
        const order = await this.prisma.order.findUnique({
            where: { id: orderId },
            include: {
                items: { include: { product: true } },
                address: true,
            },
        });
        if (!order) {
            throw new common_1.NotFoundException('Orden no encontrada');
        }
        if (order.userId !== userId) {
            throw new common_1.ForbiddenException('Acceso denegado a esta orden');
        }
        return order;
    }
    async updateOrderStatus(orderId, dto) {
        const order = await this.prisma.order.findUnique({
            where: { id: orderId },
        });
        if (!order) {
            throw new common_1.NotFoundException('Orden no encontrada');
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
    async processStripeEvent(event) {
        const paymentIntent = event.data.object;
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
        let status = null;
        if (event.type === 'payment_intent.succeeded') {
            status = 'PAID';
        }
        else if (event.type === 'payment_intent.payment_failed') {
            status = 'CANCELLED';
        }
        if (status) {
            await this.prisma.order.update({
                where: { id: order.id },
                data: { status: { set: status } },
            });
        }
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map