import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';

@Injectable()
export class LocationsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAllGovernorates() {
    return this.prisma.governorate.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' },
      include: {
        locations: {
          where: { isActive: true },
          orderBy: { nameAr: 'asc' },
        },
      },
    });
  }

  async findLocationsByGovernorate(governorateId: string) {
    const governorate = await this.prisma.governorate.findUnique({
      where: { id: governorateId },
      include: {
        locations: {
          where: { isActive: true },
          orderBy: { nameAr: 'asc' },
        },
      },
    });

    if (!governorate) {
      throw new NotFoundException('المحافظة المطلوبة غير موجودة في قاعدة البيانات الأردنية');
    }

    return governorate.locations;
  }
}
