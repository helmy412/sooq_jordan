import { Body, Controller, Get, Patch, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { PrismaService } from '../common/prisma/prisma.service';
import { Roles } from '../common/guards/roles.guard';

@ApiTags('Admin (Reference Data & Marketplace Management)')
@Roles('ADMIN', 'MODERATOR')
@Controller('admin')
export class AdminController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('stats')
  @ApiOperation({ summary: 'Get SooqJordan marketplace & Jordanian reference data summary' })
  async getDashboardStats() {
    const [
      governoratesCount,
      locationsCount,
      categoriesCount,
      brandsCount,
      modelsCount,
      adsCount,
      usersCount,
    ] = await Promise.all([
      this.prisma.governorate.count(),
      this.prisma.location.count(),
      this.prisma.category.count(),
      this.prisma.vehicleBrand.count(),
      this.prisma.vehicleModel.count(),
      this.prisma.ad.count(),
      this.prisma.user.count(),
    ]);

    return {
      country: 'JO',
      currency: 'JOD',
      governoratesCount,
      locationsCount,
      categoriesCount,
      brandsCount,
      modelsCount,
      adsCount,
      usersCount,
    };
  }

  @Post('vehicles/brands')
  @ApiOperation({ summary: 'Add a new vehicle brand dynamically without modifying source code' })
  async createBrand(
    @Body() body: { nameAr: string; nameEn: string; slug: string; isPopular?: boolean },
  ) {
    return this.prisma.vehicleBrand.create({
      data: {
        nameAr: body.nameAr,
        nameEn: body.nameEn,
        slug: body.slug,
        isPopular: body.isPopular ?? false,
      },
    });
  }

  @Patch('vehicles/brands/:id/toggle')
  @ApiOperation({ summary: 'Enable or disable a vehicle brand' })
  async toggleBrand(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() body: { isActive: boolean },
  ) {
    return this.prisma.vehicleBrand.update({
      where: { id },
      data: { isActive: body.isActive },
    });
  }

  @Post('vehicles/models')
  @ApiOperation({ summary: 'Add a new vehicle model linked to an existing brand' })
  async createModel(
    @Body()
    body: {
      brandId: string;
      nameAr: string;
      nameEn: string;
      slug: string;
    },
  ) {
    return this.prisma.vehicleModel.create({
      data: {
        brandId: body.brandId,
        nameAr: body.nameAr,
        nameEn: body.nameEn,
        slug: body.slug,
      },
    });
  }

  @Patch('vehicles/models/:id/toggle')
  @ApiOperation({ summary: 'Enable or disable a vehicle model' })
  async toggleModel(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() body: { isActive: boolean },
  ) {
    return this.prisma.vehicleModel.update({
      where: { id },
      data: { isActive: body.isActive },
    });
  }
}
