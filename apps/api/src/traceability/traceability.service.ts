import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTraceabilityRecordDto } from './dto/create-traceability-record.dto';

@Injectable()
export class TraceabilityService {
  constructor(private prisma: PrismaService) {}

  async getByProduct(productId: string) {
    const product = await this.prisma.product.findUnique({
      where: { id: productId },
    });
    if (!product) {
      throw new NotFoundException('Producto no encontrado');
    }

    return this.prisma.traceabilityRecord.findMany({
      where: { productId },
      orderBy: { timestamp: 'asc' },
    });
  }

  async createRecord(
    user: any,
    productId: string,
    dto: CreateTraceabilityRecordDto,
  ) {
    const product = await this.prisma.product.findUnique({
      where: { id: productId },
    });
    if (!product) {
      throw new NotFoundException('Producto no encontrado');
    }

    const allowedRoles = ['ADMIN', 'PRODUCER'];
    if (!allowedRoles.includes(user.role)) {
      throw new ForbiddenException('No autorizado para añadir trazabilidad');
    }

    return this.prisma.traceabilityRecord.create({
      data: {
        productId,
        stage: dto.stage,
        description: dto.description,
        location: dto.location,
        latitude: dto.latitude,
        longitude: dto.longitude,
        timestamp: new Date(dto.timestamp),
        photoUrl: dto.photoUrl,
        blockchainHash: dto.blockchainHash,
      },
    });
  }

  getQRCodeUrl(productId: string) {
    return {
      url: `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://kafe.example.com/trace/${productId}`,
    };
  }
}
