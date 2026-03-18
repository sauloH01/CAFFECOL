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
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let CartService = class CartService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getCart(userId) {
        const items = await this.prisma.cartItem.findMany({
            where: { userId },
            include: { product: true },
        });
        return items;
    }
    async addItem(userId, payload) {
        const product = await this.prisma.product.findUnique({
            where: { id: payload.productId },
        });
        if (!product || !product.isActive) {
            throw new common_1.BadRequestException('Producto inválido o no disponible');
        }
        const existing = await this.prisma.cartItem.findFirst({
            where: {
                userId,
                productId: payload.productId,
                grindType: payload.grindType,
            },
        });
        if (existing) {
            const updatedQuantity = existing.quantity + payload.quantity;
            return this.prisma.cartItem.update({
                where: { id: existing.id },
                data: { quantity: updatedQuantity },
                include: { product: true },
            });
        }
        return this.prisma.cartItem.create({
            data: {
                userId,
                productId: payload.productId,
                quantity: payload.quantity,
                grindType: payload.grindType,
            },
            include: { product: true },
        });
    }
    async updateItem(userId, itemId, payload) {
        const item = await this.prisma.cartItem.findUnique({
            where: { id: itemId },
        });
        if (!item || item.userId !== userId) {
            throw new common_1.NotFoundException('Ítem de carrito no encontrado');
        }
        if (payload.quantity !== undefined && payload.quantity < 1) {
            throw new common_1.BadRequestException('La cantidad debe ser al menos 1');
        }
        return this.prisma.cartItem.update({
            where: { id: itemId },
            data: {
                quantity: payload.quantity ?? item.quantity,
            },
            include: { product: true },
        });
    }
    async removeItem(userId, itemId) {
        const item = await this.prisma.cartItem.findUnique({
            where: { id: itemId },
        });
        if (!item || item.userId !== userId) {
            throw new common_1.NotFoundException('Ítem de carrito no encontrado');
        }
        await this.prisma.cartItem.delete({ where: { id: itemId } });
        return { success: true };
    }
    async clearCart(userId) {
        await this.prisma.cartItem.deleteMany({ where: { userId } });
        return { success: true };
    }
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CartService);
//# sourceMappingURL=cart.service.js.map