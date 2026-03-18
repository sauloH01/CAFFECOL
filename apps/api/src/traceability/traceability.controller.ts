import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { TraceabilityService } from './traceability.service';
import { CreateTraceabilityRecordDto } from './dto/create-traceability-record.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard'; // 👈 Agregado para validación de roles
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../auth/decorators/roles.decorator'; // 👈 Agregado

@ApiTags('Traceability')
@Controller('traceability')
@ApiBearerAuth('JWT-auth')
export class TraceabilityController {
  constructor(private traceabilityService: TraceabilityService) {}

  @Get(':productId')
  @ApiOperation({ summary: 'Obtener registros de trazabilidad por producto' })
  @ApiResponse({ status: 200, description: 'Registros retornados' })
  getByProduct(@Param('productId') productId: string) {
    return this.traceabilityService.getByProduct(productId);
  }

  /**
   * Se cambió la ruta a :productId para coincidir con el frontend api.post('/traceability/${productId}')
   * Se agregó el RolesGuard para proteger la integridad de la cadena de suministro.
   */
  @Post(':productId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'PRODUCER')
  @ApiOperation({
    summary: 'Agregar registro de trazabilidad (ADMIN/PRODUCER)',
  })
  @ApiResponse({ status: 201, description: 'Registro creado' })
  addRecord(
    @CurrentUser() user: any,
    @Param('productId') productId: string,
    @Body() dto: CreateTraceabilityRecordDto,
  ) {
    // Ahora el productId viene de la URL y el DTO del body directamente
    return this.traceabilityService.createRecord(
      user,
      productId,
      dto,
    );
  }

  @Get('qr/:productId')
  @ApiOperation({
    summary: 'Generar QR code URL para trazabilidad de producto',
  })
  @ApiResponse({ status: 200, description: 'URL de QR code' })
  getQRCode(@Param('productId') productId: string) {
    return this.traceabilityService.getQRCodeUrl(productId);
  }
}