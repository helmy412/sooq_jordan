import { IsEnum, IsInt, IsOptional, IsString, IsUUID, Max, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class FilterVehicleListingsDto {
  @ApiPropertyOptional({ description: 'Search keyword in Arabic or English' })
  @IsOptional()
  @IsString()
  query?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  governorateId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  locationId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  brandId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  modelId?: string;

  @ApiPropertyOptional({ minimum: 1970, maximum: 2027 })
  @IsOptional()
  @IsInt()
  @Min(1970)
  @Max(2027)
  yearFrom?: number;

  @ApiPropertyOptional({ minimum: 1970, maximum: 2027 })
  @IsOptional()
  @IsInt()
  @Min(1970)
  @Max(2027)
  yearTo?: number;

  @ApiPropertyOptional({ description: 'Minimum price in JOD (دينار أردني)' })
  @IsOptional()
  @IsInt()
  @Min(0)
  priceFrom?: number;

  @ApiPropertyOptional({ description: 'Maximum price in JOD (دينار أردني)' })
  @IsOptional()
  @IsInt()
  @Min(0)
  priceTo?: number;

  @ApiPropertyOptional({ enum: ['PETROL', 'DIESEL', 'HYBRID', 'ELECTRIC', 'PLUGIN_HYBRID'] })
  @IsOptional()
  @IsEnum(['PETROL', 'DIESEL', 'HYBRID', 'ELECTRIC', 'PLUGIN_HYBRID'])
  fuelType?: 'PETROL' | 'DIESEL' | 'HYBRID' | 'ELECTRIC' | 'PLUGIN_HYBRID';

  @ApiPropertyOptional({ enum: ['AUTOMATIC', 'MANUAL'] })
  @IsOptional()
  @IsEnum(['AUTOMATIC', 'MANUAL'])
  transmission?: 'AUTOMATIC' | 'MANUAL';

  @ApiPropertyOptional({ enum: ['NEW', 'USED'] })
  @IsOptional()
  @IsEnum(['NEW', 'USED'])
  condition?: 'NEW' | 'USED';

  @ApiPropertyOptional({ enum: ['USA', 'KOREA', 'JAPAN', 'EUROPE', 'GULF', 'JORDAN', 'OTHER'] })
  @IsOptional()
  @IsEnum(['USA', 'KOREA', 'JAPAN', 'EUROPE', 'GULF', 'JORDAN', 'OTHER'])
  importOrigin?: 'USA' | 'KOREA' | 'JAPAN' | 'EUROPE' | 'GULF' | 'JORDAN' | 'OTHER';

  @ApiPropertyOptional({ enum: ['CUSTOMS_PAID', 'CUSTOMS_UNPAID', 'TRANSIT', 'OTHER'] })
  @IsOptional()
  @IsEnum(['CUSTOMS_PAID', 'CUSTOMS_UNPAID', 'TRANSIT', 'OTHER'])
  customsStatus?: 'CUSTOMS_PAID' | 'CUSTOMS_UNPAID' | 'TRANSIT' | 'OTHER';

  @ApiPropertyOptional({ default: 1 })
  @IsOptional()
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ default: 20 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(50)
  limit?: number = 20;
}
