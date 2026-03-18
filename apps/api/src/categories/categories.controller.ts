import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CategoriesService } from './categories.service';

@ApiTags('Categories')
@Controller('categories')
export class CategoriesController {
  constructor(private categoriesService: CategoriesService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas las categorías' })
  @ApiResponse({ status: 200, description: 'Listado de categorías' })
  async findAll() {
    return this.categoriesService.findAll();
  }

  @Get(':slug/products')
  @ApiOperation({ summary: 'Listar productos de una categoría por slug' })
  @ApiResponse({ status: 200, description: 'Productos en la categoría' })
  @ApiResponse({ status: 404, description: 'Categoría no encontrada' })
  async findProductsByCategorySlug(@Param('slug') slug: string) {
    return this.categoriesService.findProductsByCategorySlug(slug);
  }
}
