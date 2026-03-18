import { OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
export declare class CacheService implements OnModuleInit {
    private configService;
    private redis;
    private readonly logger;
    private isConnected;
    constructor(configService: ConfigService);
    onModuleInit(): void;
    get<T>(key: string): Promise<T | null>;
    set(key: string, value: unknown, ttl?: number): Promise<void>;
    del(key: string): Promise<void>;
}
