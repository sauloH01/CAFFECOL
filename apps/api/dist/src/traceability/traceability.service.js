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
exports.TraceabilityService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let TraceabilityService = class TraceabilityService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getByProduct(productId) {
        const product = await this.prisma.product.findUnique({
            where: { id: productId },
        });
        if (!product) {
            throw new common_1.NotFoundException('Producto no encontrado');
        }
        return this.prisma.traceabilityRecord.findMany({
            where: { productId },
            orderBy: { timestamp: 'asc' },
        });
    }
    async createRecord(user, productId, dto) {
        const product = await this.prisma.product.findUnique({
            where: { id: productId },
        });
        if (!product) {
            throw new common_1.NotFoundException('Producto no encontrado');
        }
        const allowedRoles = ['ADMIN', 'PRODUCER'];
        if (!allowedRoles.includes(user.role)) {
            throw new common_1.ForbiddenException('No autorizado para añadir trazabilidad');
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
    getQRCodeUrl(productId) {
        return {
            url: `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://kafe.example.com/trace/${productId}`,
        };
    }
};
exports.TraceabilityService = TraceabilityService;
exports.TraceabilityService = TraceabilityService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TraceabilityService);
//# sourceMappingURL=traceability.service.js.map