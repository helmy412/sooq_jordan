import {
  IsBoolean,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  MinLength,
  MaxLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RegisterUserDto {
  @ApiProperty({ example: 'أحمد العجارمة' })
  @IsString()
  @MinLength(3, { message: 'الاسم الكامل يجب أن لا يقل عن 3 أحرف' })
  fullName: string;

  @ApiProperty({
    example: '+962791234567',
    description: 'International phone number in E.164 format, for example +962791234567',
  })
  @IsNotEmpty()
  @Matches(/^\+[1-9]\d{1,14}$/, {
    message: 'رقم الهاتف يجب أن يكون بصيغة دولية صحيحة مثل +962791234567',
  })
  phone: string;

  @ApiPropertyOptional({ example: 'ahmad@sooqjordan.com' })
  @IsOptional()
  @IsEmail({}, { message: 'البريد الإلكتروني غير صالح' })
  email?: string;

  @IsOptional()
  @Matches(/^\d{6}$/)
  verificationCode?: string;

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

export class SendRegistrationCodeDto {
  @IsEmail({}, { message: 'البريد الإلكتروني غير صالح' })
  @MaxLength(254)
  email: string;
}

export class CheckRegistrationCodeDto extends SendRegistrationCodeDto {
  @Matches(/^\d{6}$/)
  verificationCode: string;
}

export class LoginUserDto {
  @ApiProperty({
    example: '+962791234567',
    description: 'International phone number in E.164 format or email address',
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
