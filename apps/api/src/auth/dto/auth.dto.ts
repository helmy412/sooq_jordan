import {
  IsBoolean,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  MinLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RegisterUserDto {
  @ApiProperty({ example: 'أحمد العجارمة' })
  @IsString()
  @MinLength(3, { message: 'الاسم الكامل يجب أن لا يقل عن 3 أحرف' })
  fullName: string;

  @ApiProperty({
    example: '+962791234567',
    description: 'Jordanian mobile phone number (+96277..., +96278..., +96279...)',
  })
  @IsNotEmpty()
  @Matches(/^\+9627[789]\d{7}$/, {
    message: 'رقم الهاتف يجب أن يكون رقم موبايل أردني صحيح بصيغة +9627XXXXXXXX',
  })
  phone: string;

  @ApiPropertyOptional({ example: 'ahmad@sooqjordan.com' })
  @IsOptional()
  @IsEmail({}, { message: 'البريد الإلكتروني غير صالح' })
  email?: string;

  @ApiProperty({ example: 'StrongPass#2026' })
  @IsString()
  @MinLength(8, { message: 'كلمة المرور يجب أن لا تقل عن 8 خانات' })
  password: string;

  @ApiPropertyOptional({ description: 'Jordanian Governorate UUID' })
  @IsOptional()
  @IsUUID()
  governorateId?: string;

  @ApiPropertyOptional({ description: 'Jordanian City/Location UUID' })
  @IsOptional()
  @IsUUID()
  locationId?: string;

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  whatsappEnabled?: boolean = true;
}

export class LoginUserDto {
  @ApiProperty({
    example: '+962791234567',
    description: 'Jordanian phone number (+9627XXXXXXXX) or email address',
  })
  @IsString()
  @IsNotEmpty()
  identifier: string;

  @ApiProperty({ example: 'StrongPass#2026' })
  @IsString()
  @IsNotEmpty()
  password: string;
}

export class RefreshTokenDto {
  @ApiProperty()
  @IsUUID()
  userId: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  refreshToken: string;
}
