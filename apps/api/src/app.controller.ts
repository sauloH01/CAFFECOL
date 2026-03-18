import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('App')
@Controller()
export class AppController {
  @Get()
  @ApiOperation({ summary: 'API root info' })
  getRoot() {
    return {
      status: 'ok',
      message: 'KAFE API is running',
      version: '1.0',
      routes: [
        '/health',
        '/auth',
        '/users',
        '/products',
        '/categories',
        '/cart',
        '/orders',
        '/subscriptions',
        '/reviews',
        '/traceability',
        '/recommendations',
      ],
    };
  }
}
