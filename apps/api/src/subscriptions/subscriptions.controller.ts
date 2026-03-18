import { Controller, Get, Post, Body, Patch, UseGuards } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { SubscriptionsService } from './subscriptions.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Subscriptions')
@Controller('subscriptions')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT-auth')
export class SubscriptionsController {
  constructor(private subscriptionsService: SubscriptionsService) {}

  @Get('plans')
  @ApiOperation({ summary: 'Listar planes de suscripción' })
  @ApiResponse({ status: 200, description: 'Planes retornados' })
  getPlans() {
    return this.subscriptionsService.getPlans();
  }

  @Post()
  @ApiOperation({ summary: 'Crear suscripción con Stripe' })
  @ApiResponse({ status: 201, description: 'Suscripción creada' })
  create(@CurrentUser() user: any, @Body() dto: CreateSubscriptionDto) {
    return this.subscriptionsService.createSubscription(user.id, dto);
  }

  @Get('me')
  @ApiOperation({ summary: 'Mi suscripción actual' })
  @ApiResponse({ status: 200, description: 'Suscripción retornada' })
  getMe(@CurrentUser() user: any) {
    return this.subscriptionsService.getMySubscription(user.id);
  }

  @Patch('me')
  @ApiOperation({ summary: 'Cambiar plan/frecuencia de suscripción' })
  @ApiResponse({ status: 200, description: 'Suscripción actualizada' })
  updateMe(@CurrentUser() user: any, @Body() dto: UpdateSubscriptionDto) {
    return this.subscriptionsService.updateSubscription(user.id, dto);
  }

  @Post('me/pause')
  @ApiOperation({ summary: 'Pausar suscripción' })
  @ApiResponse({ status: 200, description: 'Suscripción pausada' })
  pause(@CurrentUser() user: any) {
    return this.subscriptionsService.pauseSubscription(user.id);
  }

  @Post('me/resume')
  @ApiOperation({ summary: 'Reanudar suscripción' })
  @ApiResponse({ status: 200, description: 'Suscripción reanudada' })
  resume(@CurrentUser() user: any) {
    return this.subscriptionsService.resumeSubscription(user.id);
  }

  @Post('me/cancel')
  @ApiOperation({ summary: 'Cancelar suscripción' })
  @ApiResponse({ status: 200, description: 'Suscripción cancelada' })
  cancel(@CurrentUser() user: any) {
    return this.subscriptionsService.cancelSubscription(user.id);
  }
}
