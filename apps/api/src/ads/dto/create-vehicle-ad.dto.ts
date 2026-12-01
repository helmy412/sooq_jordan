import {
  IsIn,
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
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';

export class CreateVehicleAdDto {
  @ApiProperty({ example: 'كيا نيرو 2022 هايبرد فحص كامل جمرك جديد' })
  @IsString()
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
  @IsNotEmpty({ message: 'اكتب عنوان الإعلان.' })
  title: string;

  @ApiProperty({ example: 'سيارة كيا نيرو موديل 2022 بحالة الوكالة، فحص 7 جيد...' })
  @IsString()
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
  @IsNotEmpty({ message: 'اكتب وصف الإعلان.' })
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

  @ApiProperty({ example: '00962791234567' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim().replace(/^00/, '+') : value)
  @IsOptional()
  @Matches(/^\+[1-9]\d{6,14}$/, {
    message: 'أدخل رقم الموبايل مع مفتاح الدولة، مثل 00962791234567',
  })
  contactPhone?: string;

  @ApiPropertyOptional({ enum: ['PHONE', 'EMAIL'], default: 'PHONE' })
  @IsOptional()
  @IsIn(['PHONE', 'EMAIL'])
  contactMethod?: 'PHONE' | 'EMAIL';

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
