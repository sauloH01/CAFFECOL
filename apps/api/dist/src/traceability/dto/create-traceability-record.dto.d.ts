import { TraceabilityStage } from '@prisma/client';
export declare class CreateTraceabilityRecordDto {
    stage: TraceabilityStage;
    description: string;
    location: string;
    latitude?: number;
    longitude?: number;
    timestamp: string;
    photoUrl?: string;
    blockchainHash?: string;
}
