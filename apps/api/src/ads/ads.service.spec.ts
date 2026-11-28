import { BadRequestException } from '@nestjs/common';
import { AdsService } from './ads.service';
import { PrismaService } from '../common/prisma/prisma.service';

describe('SooqJordan AdsService - Jordanian Localization & Relational Validation', () => {
  let adsService: AdsService;
  let prismaMock: {
    location: { findUnique: jest.Mock };
    vehicleModel: { findUnique: jest.Mock };
  };

  beforeEach(() => {
    prismaMock = {
      location: { findUnique: jest.fn() },
      vehicleModel: { findUnique: jest.fn() },
    };
    adsService = new AdsService(prismaMock as unknown as PrismaService);
  });

  it('rejects a city/location that does not belong to the selected Jordanian Governorate', async () => {
    prismaMock.location.findUnique.mockResolvedValue({
      id: 'loc-ramtha',
      nameAr: 'الرمثا',
      governorateId: 'gov-irbid',
    });

    await expect(
      adsService.validateJordanVehicleRelations({
        governorateId: 'gov-amman', // Mismatched governorate
        locationId: 'loc-ramtha',
        brandId: 'brand-kia',
        modelId: 'model-niro',
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('rejects a vehicle model that does not belong to the selected vehicle brand', async () => {
    prismaMock.location.findUnique.mockResolvedValue({
      id: 'loc-irbid-city',
      nameAr: 'إربد (المدينة)',
      governorateId: 'gov-irbid',
    });

    prismaMock.vehicleModel.findUnique.mockResolvedValue({
      id: 'model-niro',
      nameAr: 'نيرو',
      brandId: 'brand-kia',
    });

    await expect(
      adsService.validateJordanVehicleRelations({
        governorateId: 'gov-irbid',
        locationId: 'loc-irbid-city',
        brandId: 'brand-hyundai', // Mismatched brand
        modelId: 'model-niro',
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('accepts valid Jordanian Governorate -> City and Brand -> Model relationships', async () => {
    prismaMock.location.findUnique.mockResolvedValue({
      id: 'loc-irbid-city',
      nameAr: 'إربد (المدينة)',
      governorateId: 'gov-irbid',
    });

    prismaMock.vehicleModel.findUnique.mockResolvedValue({
      id: 'model-niro',
      nameAr: 'نيرو',
      brandId: 'brand-kia',
    });

    const result = await adsService.validateJordanVehicleRelations({
      governorateId: 'gov-irbid',
      locationId: 'loc-irbid-city',
      brandId: 'brand-kia',
      modelId: 'model-niro',
    });

    expect(result.location.nameAr).toBe('إربد (المدينة)');
    expect(result.model.nameAr).toBe('نيرو');
  });
});
