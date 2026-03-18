import { PrismaService } from '../prisma/prisma.service';
import { CacheService } from '../cache/cache.service';
export declare class HealthController {
    private prisma;
    private cache;
    constructor(prisma: PrismaService, cache: CacheService);
    check(): Promise<{
        status: string;
        timestamp: string;
        service: string;
        db: string;
        redis: string;
        uptime: number;
    }>;
}
