import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { FilterVehicleListingsDto } from './dto/filter-vehicles.dto';

@Injectable()
export class VehiclesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAllBrands() {
    return this.prisma.vehicleBrand.findMany({
      where: { isActive: true },
      orderBy: [{ isPopular: 'desc' }, { sortOrder: 'asc' }],
      include: {
        models: {
          where: { isActive: true },
          orderBy: { nameAr: 'asc' },
        },
      },
    });
  }

  async findModelsByBrand(brandId: string) {
    const brand = await this.prisma.vehicleBrand.findUnique({
      where: { id: brandId },
      include: {
        models: {
          where: { isActive: true },
          orderBy: { nameAr: 'asc' },
        },
      },
    });

    if (!brand) {
      throw new NotFoundException('ماركة السيارة غير موجودة في قاعدة البيانات');
    }

    return brand.models;
  }

  async findVehicleCategories() {
    return this.prisma.vehicleCategory.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' },
    });
  }

  async findVehicleAttributes() {
    return this.prisma.vehicleAttribute.findMany({
      where: { isActive: true },
      orderBy: [{ attributeKey: 'asc' }, { sortOrder: 'asc' }],
    });
  }

  async filterVehicleListings(filters: FilterVehicleListingsDto) {
    const page = filters.page ?? 1;
    const limit = filters.limit ?? 20;
    const skip = (page - 1) * limit;

    const whereClause = {
      brandId: filters.brandId,
      modelId: filters.modelId,
      fuelType: filters.fuelType,
      transmission: filters.transmission,
      condition: filters.condition,
      importOrigin: filters.importOrigin,
      customsStatus: filters.customsStatus,
      manufacturingYear:
        filters.yearFrom || filters.yearTo
          ? {
              gte: filters.yearFrom,
              lte: filters.yearTo,
            }
          : undefined,
      ad: {
        status: 'ACTIVE' as const,
        governorateId: filters.governorateId,
        locationId: filters.locationId,
        priceJod:
          filters.priceFrom || filters.priceTo
            ? {
                gte: filters.priceFrom,
                lte: filters.priceTo,
              }
            : undefined,
        OR: filters.query
          ? [
              { title: { contains: filters.query, mode: 'insensitive' as const } },
              { description: { contains: filters.query, mode: 'insensitive' as const } },
            ]
          : undefined,
      },
    };

    const [items, total] = await Promise.all([
      this.prisma.vehicleListing.findMany({
        where: whereClause,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          brand: true,
          model: true,
          ad: {
            include: {
              governorate: true,
              location: true,
              images: { orderBy: { sortOrder: 'asc' } },
            },
          },
        },
      }),
      this.prisma.vehicleListing.count({ where: whereClause }),
    ]);

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
}
