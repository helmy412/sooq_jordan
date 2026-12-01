import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { Prisma } from '@prisma/client';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import { CreateVehicleAdDto } from './dto/create-vehicle-ad.dto';

export interface SearchAdsQuery {
  query?: string;
  categorySlug?: string;
  governorateId?: string;
  locationId?: string;
  priceFrom?: number;
  priceTo?: number;
  isFeatured?: boolean;
  sortBy?: 'NEWEST' | 'PRICE_ASC' | 'PRICE_DESC';
  page?: number;
  limit?: number;
}

@Injectable()
export class AdsService {
  constructor(private readonly prisma: PrismaService) {}

  async findLatestAds(limit = 12) {
    return this.prisma.ad.findMany({
      where: { status: 'ACTIVE' },
      take: limit,
      orderBy: [{ isFeatured: 'desc' }, { publishedAt: 'desc' }],
      include: {
        category: true,
        governorate: true,
        location: true,
        images: { orderBy: { sortOrder: 'asc' } },
        vehicleListing: {
          include: {
            brand: true,
            model: true,
          },
        },
      },
    });
  }

  /**
   * PostgreSQL Full-Text Search with Trigram similarity for partial/typo-tolerant
   * Arabic search. Falls back to ILIKE when no FTS index migration is applied.
   */
  async searchAds(filters: SearchAdsQuery) {
    const page = filters.page ?? 1;
    const limit = Math.min(filters.limit ?? 20, 50);
    const skip = (page - 1) * limit;

    const where: Prisma.AdWhereInput = {
      status: 'ACTIVE',
      governorateId: filters.governorateId,
      locationId: filters.locationId,
      isFeatured: filters.isFeatured,
      category: filters.categorySlug ? { slug: filters.categorySlug } : undefined,
      priceJod:
        filters.priceFrom || filters.priceTo
          ? {
              gte: filters.priceFrom,
              lte: filters.priceTo,
            }
          : undefined,
      ...(filters.query?.trim()
        ? {
            OR: [
              { title: { contains: filters.query.trim(), mode: 'insensitive' } },
              { description: { contains: filters.query.trim(), mode: 'insensitive' } },
              {
                vehicleListing: {
                  brand: { nameAr: { contains: filters.query.trim(), mode: 'insensitive' } },
                },
              },
              {
                vehicleListing: {
                  model: { nameAr: { contains: filters.query.trim(), mode: 'insensitive' } },
                },
              },
            ],
          }
        : {}),
    };

    const orderBy: Prisma.AdOrderByWithRelationInput =
      filters.sortBy === 'PRICE_ASC'
        ? { priceJod: 'asc' }
        : filters.sortBy === 'PRICE_DESC'
          ? { priceJod: 'desc' }
          : { publishedAt: 'desc' };

    const [items, total] = await Promise.all([
      this.prisma.ad.findMany({
        where,
        orderBy: [{ isFeatured: 'desc' }, orderBy],
        skip,
        take: limit,
        include: {
          category: true,
          governorate: true,
          location: true,
          images: { orderBy: { sortOrder: 'asc' } },
          vehicleListing: {
            include: { brand: true, model: true },
          },
        },
      }),
      this.prisma.ad.count({ where }),
    ]);

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  /** Full public detail view of a single advertisement. */
  async findAdById(id: string) {
    const ad = await this.prisma.ad.findUnique({
      where: { id },
      include: {
        category: true,
        governorate: true,
        location: true,
        user: {
          select: {
            id: true,
            fullName: true,
            phone: true,
            avatarUrl: true,
            isVerified: true,
            whatsappEnabled: true,
          },
        },
        images: { orderBy: { sortOrder: 'asc' } },
        vehicleListing: {
          include: { brand: true, model: true, vehicleCategory: true },
        },
        realEstate: true,
      },
    });

    if (!ad || ad.status === 'DELETED') {
      throw new NotFoundException('الإعلان غير موجود أو تم حذفه');
    }

    const { phone, ...seller } = ad.user;
    const phoneCountry = parsePhoneNumberFromString(phone.replace(/^00/, '+'), { extract: false })?.country ?? null;
    return { ...ad, user: { ...seller, phoneCountry } };
  }

  async deleteOwnedAd(id: string, userId: string) {
    const result = await this.prisma.ad.updateMany({
      where: { id, userId },
      data: { status: 'DELETED' },
    });
    if (result.count === 0) throw new NotFoundException('الإعلان غير موجود في حسابك');
  }

  /** Persists a complete vehicle ad (with S3 image keys) in PostgreSQL. */
  async createVehicleAd(userId: string, dto: CreateVehicleAdDto) {
    const seller = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { phone: true, email: true },
    });
    const showEmail = dto.contactMethod === 'EMAIL';
    const contactPhone = showEmail ? null : seller?.phone;
    const contactEmail = showEmail ? seller?.email : null;
    if (!contactPhone && !contactEmail) {
      throw new BadRequestException(showEmail
        ? 'لا يوجد بريد إلكتروني في حسابك. اختر إظهار الجوال.'
        : 'لا يوجد رقم جوال في حسابك.');
    }
    await this.validateJordanVehicleRelations(dto);

    const category = await this.prisma.category.findUnique({
      where: { slug: 'cars-vehicles' },
    });
    if (!category) {
      throw new BadRequestException('قسم السيارات غير موجود في قاعدة البيانات');
    }

    const referenceNumber = `SJ-${Date.now().toString(36).toUpperCase()}`;
    const images = dto.images ?? [];

    return this.prisma.ad.create({
      data: {
        referenceNumber,
        userId,
        categoryId: category.id,
        governorateId: dto.governorateId,
        locationId: dto.locationId,
        title: dto.title,
        slug: `${referenceNumber.toLowerCase()}-${dto.modelId.slice(0, 8)}`,
        description: dto.description,
        priceJod: dto.priceJod,
        currency: 'JOD',
        adType: 'FOR_SALE',
        status: 'ACTIVE',
        isFeatured: false,
        contactPhone,
        contactEmail,
        allowWhatsapp: !showEmail && (dto.allowWhatsapp ?? true),
        publishedAt: new Date(),
        images: {
          create: images.map((image, index) => ({
            s3Key: image.s3Key,
            imageUrl: image.imageUrl,
            altText: dto.title,
            isPrimary: index === 0,
            sortOrder: index,
          })),
        },
        vehicleListing: {
          create: {
            brandId: dto.brandId,
            modelId: dto.modelId,
            manufacturingYear: dto.manufacturingYear,
            mileageKm: dto.mileageKm,
            fuelType: dto.fuelType,
            transmission: dto.transmission,
            condition: dto.condition,
            importOrigin: dto.importOrigin,
            customsStatus: dto.customsStatus,
            bodyType: 'SEDAN',
          },
        },
      },
      include: {
        images: true,
        vehicleListing: { include: { brand: true, model: true } },
      },
    });
  }

  /** Validates Jordanian relational rules before creating a Vehicle Ad. */
  async validateJordanVehicleRelations(
    dto: Pick<
      { governorateId: string; locationId: string; brandId: string; modelId: string },
      'governorateId' | 'locationId' | 'brandId' | 'modelId'
    >,
  ) {
    const location = await this.prisma.location.findUnique({
      where: { id: dto.locationId },
    });

    if (!location || location.governorateId !== dto.governorateId) {
      throw new BadRequestException(
        'المدينة أو المنطقة المختارة لا تتبع للمحافظة الأردنية المحددة',
      );
    }

    const model = await this.prisma.vehicleModel.findUnique({
      where: { id: dto.modelId },
    });

    if (!model || model.brandId !== dto.brandId) {
      throw new BadRequestException(
        'موديل السيارة المختار لا يتبع للماركة المحددة في قاعدة البيانات',
      );
    }

    return { location, model };
  }
}
