import { Controller, Get, Patch, Post, Body, UseGuards } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdateFlavorProfileDto } from './dto/update-flavor-profile.dto';
import { CreateAddressDto } from './dto/create-address.dto';

@ApiTags('Users')
@Controller('users')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT-auth')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get('me')
  @ApiOperation({ summary: 'Obtener perfil del usuario actual' })
  @ApiResponse({ status: 200, description: 'Perfil retornado' })
  @ApiResponse({ status: 401, description: 'No autorizado' })
  getMe(@CurrentUser() user: { id: string }) {
    return this.usersService.getMe(user.id);
  }

  @Patch('me')
  @ApiOperation({ summary: 'Actualizar perfil del usuario actual' })
  @ApiResponse({ status: 200, description: 'Perfil actualizado' })
  updateMe(@CurrentUser() user: { id: string }, @Body() dto: UpdateUserDto) {
    return this.usersService.updateMe(user.id, dto);
  }

  @Patch('me/flavor-profile')
  @ApiOperation({ summary: 'Actualizar el perfil de sabor del usuario' })
  @ApiResponse({ status: 200, description: 'Perfil de sabor actualizado' })
  updateFlavorProfile(
    @CurrentUser() user: { id: string },
    @Body() dto: UpdateFlavorProfileDto,
  ) {
    return this.usersService.updateFlavorProfile(user.id, dto);
  }

  @Get('me/addresses')
  @ApiOperation({ summary: 'Listar direcciones del usuario' })
  @ApiResponse({ status: 200, description: 'Direcciones retornadas' })
  getAddresses(@CurrentUser() user: { id: string }) {
    return this.usersService.getAddresses(user.id);
  }

  @Post('me/addresses')
  @ApiOperation({ summary: 'Agregar una nueva dirección al usuario' })
  @ApiResponse({ status: 201, description: 'Dirección creada' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  addAddress(
    @CurrentUser() user: { id: string },
    @Body() dto: CreateAddressDto,
  ) {
    return this.usersService.addAddress(user.id, dto);
  }
}
