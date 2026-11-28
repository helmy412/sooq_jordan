import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  Max,
  Min,
  MinLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateVehicleAdDto {
  @ApiProperty({ example: 'كيا نيرو 2022 هايبرد فحص كامل جمرك جديد' })
  @IsString()
  @MinLength(5)
  title: string;

  @ApiProperty({ example: 'سيارة كيا نيرو موديل 2022 بحالة الوكالة، فحص 7 جيد...' })
  @IsString()
  @MinLength(15)
  description: string;

  @ApiProperty({ description: 'Price strictly in Jordanian Dinars (JOD)', example: 15000 })
  @IsNumber()
  @Min(1)
  priceJod: number;

  @ApiProperty({ description: 'Jordanian Governorate UUID' })
  @IsUUID()
  governorateId: string;

  @ApiProperty({ description: 'Jordanian City/District UUID belonging to the selected Governorate' })
  @IsUUID()
  locationId: string;

  @ApiProperty({ description: 'Vehicle Brand UUID' })
  @IsUUID()
  brandId: string;

  @ApiProperty({ description: 'Vehicle Model UUID belonging to the selected Brand' })
  @IsUUID()
  modelId: string;

  @ApiProperty({ example: 2022 })
  @IsInt()
  @Min(1970)
  @Max(2027)
  manufacturingYear: number;

  @ApiProperty({ example: 45000 })
  @IsInt()
  @Min(0)
  mileageKm: number;

  @ApiProperty({ enum: ['PETROL', 'DIESEL', 'HYBRID', 'ELECTRIC', 'PLUGIN_HYBRID'] })
  @IsEnum(['PETROL', 'DIESEL', 'HYBRID', 'ELECTRIC', 'PLUGIN_HYBRID'])
  fuelType: 'PETROL' | 'DIESEL' | 'HYBRID' | 'ELECTRIC' | 'PLUGIN_HYBRID';

  @ApiProperty({ enum: ['AUTOMATIC', 'MANUAL'] })
  @IsEnum(['AUTOMATIC', 'MANUAL'])
  transmission: 'AUTOMATIC' | 'MANUAL';

  @ApiProperty({ enum: ['NEW', 'USED'] })
  @IsEnum(['NEW', 'USED'])
  condition: 'NEW' | 'USED';

  @ApiProperty({ enum: ['USA', 'KOREA', 'JAPAN', 'EUROPE', 'GULF', 'JORDAN', 'OTHER'] })
  @IsEnum(['USA', 'KOREA', 'JAPAN', 'EUROPE', 'GULF', 'JORDAN', 'OTHER'])
  importOrigin: 'USA' | 'KOREA' | 'JAPAN' | 'EUROPE' | 'GULF' | 'JORDAN' | 'OTHER';

  @ApiProperty({ enum: ['CUSTOMS_PAID', 'CUSTOMS_UNPAID', 'TRANSIT', 'OTHER'] })
  @IsEnum(['CUSTOMS_PAID', 'CUSTOMS_UNPAID', 'TRANSIT', 'OTHER'])
  customsStatus: 'CUSTOMS_PAID' | 'CUSTOMS_UNPAID' | 'TRANSIT' | 'OTHER';

  @ApiProperty({ example: '+962791234567' })
  @IsNotEmpty()
  @Matches(/^\+9627[789]\d{7}$/, {
    message: 'رقم الهاتف يجب أن يكون رقم موبايل أردني صحيح بصيغة +9627XXXXXXXX',
  })
  contactPhone: string;

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  allowWhatsapp?: boolean = true;

  @ApiPropertyOptional({
    description: 'Unlimited S3 object keys and public URLs returned by /uploads/images',
  })
  @IsOptional()
  images?: Array<{ s3Key: string; imageUrl: string }>;
}
