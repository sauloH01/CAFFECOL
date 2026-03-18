import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { CartService } from './cart.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { CreateCartItemDto } from './dto/create-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';

@ApiTags('Cart')
@Controller('cart')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT-auth')
export class CartController {
  constructor(private cartService: CartService) {}

  @Get()
  @ApiOperation({ summary: 'Obtener carrito del usuario autenticado' })
  @ApiResponse({ status: 200, description: 'Carrito retornado' })
  getCart(@CurrentUser() user: any) {
    return this.cartService.getCart(user.id);
  }

  @Post()
  @ApiOperation({ summary: 'Agregar item al carrito' })
  @ApiResponse({ status: 201, description: 'Item agregado' })
  addItem(@CurrentUser() user: any, @Body() dto: CreateCartItemDto) {
    return this.cartService.addItem(user.id, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar cantidad de item en carrito' })
  @ApiResponse({ status: 200, description: 'Item actualizado' })
  updateItem(
    @CurrentUser() user: any,
    @Param('id') id: string,
    @Body() dto: UpdateCartItemDto,
  ) {
    return this.cartService.updateItem(user.id, id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar ítem del carrito' })
  @ApiResponse({ status: 200, description: 'Item eliminado' })
  removeItem(@CurrentUser() user: any, @Param('id') id: string) {
    return this.cartService.removeItem(user.id, id);
  }

  @Delete()
  @ApiOperation({ summary: 'Vaciar carrito' })
  @ApiResponse({ status: 200, description: 'Carrito vaciado' })
  clearCart(@CurrentUser() user: any) {
    return this.cartService.clearCart(user.id);
  }
}
