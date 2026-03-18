import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { GetProductsQueryDto } from './dto/get-products-query.dto';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: GetProductsQueryDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 12;
    const offset = (page - 1) * limit;

    const where: any = {
      isActive: true,
    };

    if (query.origin) {
      const originValues = Array.isArray(query.origin)
        ? query.origin
        : [query.origin];
      where.OR = [
        ...(where.OR ?? []),
        ...originValues.map((origin) => ({
          originCountry: { contains: origin, mode: 'insensitive' },
        })),
      ];
    }

    if (query.process) {
      const processValues = Array.isArray(query.process)
        ? query.process
        : [query.process];
      where.process = { in: processValues };
    }

    if (query.roast) {
      const roastValues = Array.isArray(query.roast)
        ? query.roast
        : [query.roast];
      where.roastLevel = { in: roastValues };
    }

    if (query.originRegion) {
      const regionValues = Array.isArray(query.originRegion)
        ? query.originRegion
        : [query.originRegion];
      where.OR = [
        ...(where.OR ?? []),
        ...regionValues.map((region) => ({
          originRegion: { contains: region, mode: 'insensitive' },
        })),
      ];
    }

    if (query.minPrice !== undefined || query.maxPrice !== undefined) {
      where.priceCents = {};
      if (query.minPrice !== undefined) {
        where.priceCents.gte = query.minPrice;
      }
      if (query.maxPrice !== undefined) {
        where.priceCents.lte = query.maxPrice;
      }
    }

    if (query.search) {
      where.OR = [
        { name: { contains: query.search, mode: 'insensitive' } },
        { description: { contains: query.search, mode: 'insensitive' } },
        { originCountry: { contains: query.search, mode: 'insensitive' } },
        { originRegion: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    const orderField = query.sortBy ?? 'createdAt';

    const orderBy: any = {};
    orderBy[orderField] = query.order ?? 'desc';

    const [total, products] = await Promise.all([
      this.prisma.product.count({ where }),
      this.prisma.product.findMany({
        where,
        skip: offset,
        take: limit,
        orderBy,
        include: {
          producer: true,
          reviews: true,
        },
      }),
    ]);

    const totalPages = Math.max(1, Math.ceil(total / limit));

    return {
      data: products,
      total,
      page,
      limit,
      totalPages,
    };
  }

  async findFeatured() {
    const products = await this.prisma.product.findMany({
      where: { isActive: true },
      orderBy: {
        scoreSca: 'desc',
      },
      take: 12,
      include: {
        producer: true,
      },
    });

    return products;
  }

  async findOne(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: {
        producer: true,
        reviews: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                avatarUrl: true,
              },
            },
          },
        },
      },
    });

    if (!product) {
      throw new NotFoundException('Producto no encontrado');
    }

    return product;
  }

  async create(createProductDto: CreateProductDto) {
    const productData: any = {
      name: createProductDto.name,
      description: createProductDto.description,
      originCountry: createProductDto.originCountry,
      originRegion: createProductDto.originRegion,
      variety: createProductDto.variety,
      process: createProductDto.process,
      roastLevel: createProductDto.roastLevel,
      flavorNotes: createProductDto.flavorNotes,
      scoreSca: createProductDto.scoreSca,
      priceCents: createProductDto.priceCents,
      weightGrams: createProductDto.weightGrams,
      stockQuantity: createProductDto.stockQuantity,
      imageUrl: createProductDto.imageUrl,
      isActive: createProductDto.isActive ?? true,
      harvestDate: createProductDto.harvestDate,
      sweetness: createProductDto.sweetness,
      acidity: createProductDto.acidity,
      body: createProductDto.body,
      bitterness: createProductDto.bitterness,
      aftertaste: createProductDto.aftertaste,
      producer: {
        connect: { id: createProductDto.producerId },
      },
    };

    if (createProductDto.stripePriceId) {
      productData.stripePriceId = createProductDto.stripePriceId;
    }
    if (createProductDto.latitude !== undefined) {
      productData.latitude = createProductDto.latitude;
    }
    if (createProductDto.longitude !== undefined) {
      productData.longitude = createProductDto.longitude;
    }

    const product = await this.prisma.product.create({
      data: productData,
      include: {
        producer: true,
      },
    });

    return product;
  }

  async update(id: string, updateProductDto: UpdateProductDto) {
    const existing = await this.prisma.product.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Producto no encontrado');
    }

    const updateData: any = {
      ...updateProductDto,
    };

    if (updateProductDto.producerId) {
      updateData.producer = { connect: { id: updateProductDto.producerId } };
      delete updateData.producerId;
    }

    return this.prisma.product.update({
      where: { id },
      data: updateData,
      include: {
        producer: true,
      },
    });
  }

  async remove(id: string) {
    const existing = await this.prisma.product.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Producto no encontrado');
    }

    await this.prisma.product.delete({ where: { id } });
    return { success: true, id };
  }
}
