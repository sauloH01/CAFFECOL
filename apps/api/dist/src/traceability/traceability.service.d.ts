import { PrismaService } from '../prisma/prisma.service';
import { CreateTraceabilityRecordDto } from './dto/create-traceability-record.dto';
export declare class TraceabilityService {
    private prisma;
    constructor(prisma: PrismaService);
    getByProduct(productId: string): Promise<{
        id: string;
        description: string | null;
        createdAt: Date;
        latitude: import("@prisma/client/runtime/library").Decimal | null;
        longitude: import("@prisma/client/runtime/library").Decimal | null;
        photoUrl: string | null;
        productId: string;
        stage: import("@prisma/client").$Enums.TraceabilityStage;
        location: string | null;
        timestamp: Date;
        blockchainHash: string | null;
    }[]>;
    createRecord(user: any, productId: string, dto: CreateTraceabilityRecordDto): Promise<{
        id: string;
        description: string | null;
        createdAt: Date;
        latitude: import("@prisma/client/runtime/library").Decimal | null;
        longitude: import("@prisma/client/runtime/library").Decimal | null;
        photoUrl: string | null;
        productId: string;
        stage: import("@prisma/client").$Enums.TraceabilityStage;
        location: string | null;
        timestamp: Date;
        blockchainHash: string | null;
    }>;
    getQRCodeUrl(productId: string): {
        url: string;
    };
}
