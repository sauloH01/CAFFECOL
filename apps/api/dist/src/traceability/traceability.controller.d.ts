import { TraceabilityService } from './traceability.service';
import { CreateTraceabilityRecordDto } from './dto/create-traceability-record.dto';
export declare class TraceabilityController {
    private traceabilityService;
    constructor(traceabilityService: TraceabilityService);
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
    addRecord(user: any, productId: string, dto: CreateTraceabilityRecordDto): Promise<{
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
    getQRCode(productId: string): {
        url: string;
    };
}
