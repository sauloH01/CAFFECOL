import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Redis } from '@upstash/redis';

@Injectable()
export class CacheService implements OnModuleInit {
  private redis: Redis;
  private readonly logger = new Logger(CacheService.name);
  private isConnected = false;

  constructor(private configService: ConfigService) {}

  onModuleInit() {
    const url = this.configService.get<string>('UPSTASH_REDIS_REST_URL');
    const token = this.configService.get<string>('UPSTASH_REDIS_REST_TOKEN');

    if (!url || !token || url.includes('TU-URL')) {
      this.logger.warn('⚠️ Redis not configured');
      return;
    }

    try {
      this.redis = new Redis({ url, token });
      this.isConnected = true;
      this.logger.log('✅ Upstash Redis connected');
    } catch (error) {
      this.logger.error('❌ Redis failed:', error);
    }
  }

  async get<T>(key: string): Promise<T | null> {
    if (!this.isConnected) return null;
    try {
      return await this.redis.get<T>(key);
    } catch {
      return null;
    }
  }

  async set(key: string, value: unknown, ttl = 300): Promise<void> {
    if (!this.isConnected) return;
    try {
      await this.redis.set(key, value, { ex: ttl });
    } catch {
      /* silent */
    }
  }

  async del(key: string): Promise<void> {
    if (!this.isConnected) return;
    try {
      await this.redis.del(key);
    } catch {
      /* silent */
    }
  }
}
