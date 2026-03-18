export declare enum TraceStage {
    HARVESTED = "HARVESTED",
    PROCESSED = "PROCESSED",
    ROASTED = "ROASTED",
    PACKAGED = "PACKAGED",
    SHIPPED = "SHIPPED"
}
export declare class CreateTraceEventDto {
    productId: string;
    stage: TraceStage;
    description: string;
    location: string;
    latitude?: number;
    longitude?: number;
}
