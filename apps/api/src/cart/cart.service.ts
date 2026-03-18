import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCartItemDto } from './dto/create-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';

@Injectable()
export class CartService {
  constructor(private prisma: PrismaService) {}

  async getCart(userId: string) {
    const items = await this.prisma.cartItem.findMany({
      where: { userId },
      include: { product: true },
    });

    return items;
  }

  async addItem(userId: string, payload: CreateCartItemDto) {
    const product = await this.prisma.product.findUnique({
      where: { id: payload.productId },
    });
    if (!product || !product.isActive) {
      throw new BadRequestException('Producto inválido o no disponible');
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

  async updateItem(userId: string, itemId: string, payload: UpdateCartItemDto) {
    const item = await this.prisma.cartItem.findUnique({
      where: { id: itemId },
    });
    if (!item || item.userId !== userId) {
      throw new NotFoundException('Ítem de carrito no encontrado');
    }

    if (payload.quantity !== undefined && payload.quantity < 1) {
      throw new BadRequestException('La cantidad debe ser al menos 1');
    }

    return this.prisma.cartItem.update({
      where: { id: itemId },
      data: {
        quantity: payload.quantity ?? item.quantity,
      },
      include: { product: true },
    });
  }

  async removeItem(userId: string, itemId: string) {
    const item = await this.prisma.cartItem.findUnique({
      where: { id: itemId },
    });
    if (!item || item.userId !== userId) {
      throw new NotFoundException('Ítem de carrito no encontrado');
    }

    await this.prisma.cartItem.delete({ where: { id: itemId } });
    return { success: true };
  }

  async clearCart(userId: string) {
    await this.prisma.cartItem.deleteMany({ where: { userId } });
    return { success: true };
  }
}
