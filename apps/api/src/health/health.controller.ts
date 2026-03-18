import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.service';
import { CacheService } from '../cache/cache.service';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(
    private prisma: PrismaService,
    private cache: CacheService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Health check' })
  async check() {
    let db = 'ok';
    try {
      await this.prisma.$queryRaw`SELECT 1`;
    } catch {
      db = 'error';
    }

    let redis = 'ok';
    try {
      await this.cache.set('hc', 'ok', 10);
      const r = await this.cache.get('hc');
      if (r !== 'ok') redis = 'degraded';
    } catch {
      redis = 'error';
    }

    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'kafe-api',
      db,
      redis,
      uptime: Math.floor(process.uptime()),
    };
  }
}
