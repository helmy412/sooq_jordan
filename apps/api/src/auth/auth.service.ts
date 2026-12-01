import {
  BadRequestException,
  ConflictException,
  Injectable,
  HttpException,
  HttpStatus,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { createHmac, randomInt } from 'node:crypto';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../common/prisma/prisma.service';
import { LoginUserDto, RefreshTokenDto, RegisterUserDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  private emailCodeDigest(email: string, code: string) {
    const secret = process.env.REGISTRATION_EMAIL_CODE_SECRET;
    if (!secret) throw new ServiceUnavailableException('خدمة التحقق بالبريد غير متاحة مؤقتًا');
    return createHmac('sha256', secret).update(email).update(':').update(code).digest('hex');
  }

  async sendRegistrationCode(rawEmail: string) {
    const email = rawEmail.trim().toLowerCase();
    const key = process.env.RESEND_API_KEY;
    const from = process.env.REGISTRATION_EMAIL_FROM;
    const testRecipient = process.env.REGISTRATION_EMAIL_TEST_RECIPIENT?.trim().toLowerCase();
    if ((!testRecipient || email !== testRecipient)
      && process.env.REQUIRE_REGISTRATION_EMAIL_CODE !== 'true') {
      throw new ServiceUnavailableException('خدمة التحقق بالبريد غير متاحة مؤقتًا');
    }
    if (!key || !from) {
      throw new ServiceUnavailableException('خدمة التحقق بالبريد غير متاحة مؤقتًا');
    }
    const code = String(randomInt(1_000_000)).padStart(6, '0');
    const digest = this.emailCodeDigest(email, code);
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 10 * 60_000);
    const retryBefore = new Date(now.getTime() - 60_000);
    const claimed = await this.prisma.$executeRaw`
      INSERT INTO "RegistrationEmailCode" ("email", "digest", "sentAt", "expiresAt")
      VALUES (${email}, ${digest}, ${now}, ${expiresAt})
      ON CONFLICT ("email") DO UPDATE
      SET "digest" = EXCLUDED."digest", "sentAt" = EXCLUDED."sentAt",
          "expiresAt" = EXCLUDED."expiresAt", "attempts" = 0
      WHERE "RegistrationEmailCode"."sentAt" <= ${retryBefore}
    `;
    if (claimed === 0) throw new HttpException('انتظر دقيقة قبل طلب رمز جديد', HttpStatus.TOO_MANY_REQUESTS);

    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from,
          to: [email],
          subject: 'رمز التحقق لسوق الأردن',
          text: `رمز إنشاء حسابك في سوق الأردن هو: ${code}\nالرمز صالح لمدة 10 دقائق.`,
        }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) throw new Error('Email provider rejected the request');
    } catch {
      await this.prisma.registrationEmailCode.deleteMany({ where: { email, digest } });
      throw new ServiceUnavailableException('تعذّر إرسال رمز التحقق الآن. حاول بعد قليل.');
    }
    return { success: true };
  }

  async checkRegistrationCode(rawEmail: string, code: string) {
    const email = rawEmail.trim().toLowerCase();
    const testRecipient = process.env.REGISTRATION_EMAIL_TEST_RECIPIENT?.trim().toLowerCase();
    if (process.env.REQUIRE_REGISTRATION_EMAIL_CODE !== 'true' && email !== testRecipient) {
      throw new ServiceUnavailableException('خدمة التحقق بالبريد غير متاحة مؤقتًا');
    }
    const digest = this.emailCodeDigest(email, code);
    const attempt = await this.prisma.registrationEmailCode.updateMany({
      where: { email, digest: { not: digest }, expiresAt: { gt: new Date() }, attempts: { lt: 5 } },
      data: { attempts: { increment: 1 } },
    });
    if (attempt.count) throw new BadRequestException('رمز التحقق غير صحيح');
    const challenge = await this.prisma.registrationEmailCode.findFirst({
      where: { email, digest, expiresAt: { gt: new Date() }, attempts: { lt: 5 } },
      select: { email: true },
    });
    if (!challenge) throw new BadRequestException('رمز التحقق غير صالح أو انتهت صلاحيته. اطلب رمزًا جديدًا.');
    return digest;
  }

  async register(dto: RegisterUserDto) {
    const requireCode = process.env.REQUIRE_REGISTRATION_EMAIL_CODE === 'true';
    const email = requireCode ? dto.email?.trim().toLowerCase() : dto.email;
    const code = dto.verificationCode;
    if (requireCode && (!email || !code)) {
      throw new BadRequestException('أدخل بريدك الإلكتروني ورمز التحقق');
    }
    const digest = requireCode && email && code ? await this.checkRegistrationCode(email, code) : null;
    const existingPhone = await this.prisma.user.findUnique({
      where: { phone: dto.phone },
    });
    if (existingPhone) {
      throw new ConflictException('رقم الهاتف الأردني مسجل مسبقاً في سوق الأردن');
    }

    if (email) {
      const existingEmail = await this.prisma.user.findUnique({
        where: { email },
      });
      if (existingEmail) {
        throw new ConflictException('البريد الإلكتروني مسجل مسبقاً');
      }
    }

    if (dto.governorateId && dto.locationId) {
      const location = await this.prisma.location.findUnique({
        where: { id: dto.locationId },
      });
      if (!location || location.governorateId !== dto.governorateId) {
        throw new BadRequestException('المدينة المختارة لا تتبع للمحافظة الأردنية المحددة');
      }
    }

    const passwordHash = await argon2.hash(dto.password, {
      type: argon2.argon2id,
    });

    const userData = {
      fullName: dto.fullName,
      phone: dto.phone,
      email,
      passwordHash,
      governorateId: dto.governorateId,
      locationId: dto.locationId,
      whatsappEnabled: dto.whatsappEnabled ?? true,
    };
    const user = email && digest
      ? await this.prisma.$transaction(async (tx) => {
          const consumed = await tx.registrationEmailCode.deleteMany({
            where: { email, digest, expiresAt: { gt: new Date() }, attempts: { lt: 5 } },
          });
          if (!consumed.count) throw new BadRequestException('رمز التحقق غير صالح أو تم استخدامه');
          return tx.user.create({ data: userData });
        }).catch((error: unknown) => {
          if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
            throw new ConflictException('رقم الهاتف أو البريد الإلكتروني مسجل مسبقًا');
          }
          throw error;
        })
      : await this.prisma.user.create({ data: userData });

    const tokens = await this.issueTokens(user.id, user.phone, user.role);
    await this.updateRefreshTokenHash(user.id, tokens.refreshToken);

    return {
      user: {
        id: user.id,
        fullName: user.fullName,
        phone: user.phone,
        email: user.email,
        role: user.role,
      },
      ...tokens,
    };
  }

  async login(dto: LoginUserDto) {
    const user = await this.prisma.user.findFirst({
      where: {
        OR: [{ phone: dto.identifier }, { email: dto.identifier }],
      },
    });

    if (!user || !user.isActive) {
      throw new UnauthorizedException('بيانات تسجيل الدخول غير صحيحة');
    }

    const isPasswordValid = await argon2.verify(user.passwordHash, dto.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('بيانات تسجيل الدخول غير صحيحة');
    }

    const tokens = await this.issueTokens(user.id, user.phone, user.role);
    await this.updateRefreshTokenHash(user.id, tokens.refreshToken);

    return {
      user: {
        id: user.id,
        fullName: user.fullName,
        phone: user.phone,
        email: user.email,
        role: user.role,
      },
      ...tokens,
    };
  }

  async refreshTokens(dto: RefreshTokenDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: dto.userId },
    });

    if (!user || !user.refreshTokenHash || !user.isActive) {
      throw new UnauthorizedException('جلسة غير صالحة، يرجى تسجيل الدخول مجدداً');
    }

    const isRefreshValid = await argon2.verify(user.refreshTokenHash, dto.refreshToken);
    if (!isRefreshValid) {
      throw new UnauthorizedException('رمز التحديث غير صالح');
    }

    const tokens = await this.issueTokens(user.id, user.phone, user.role);
    await this.updateRefreshTokenHash(user.id, tokens.refreshToken);

    return tokens;
  }

  async logout(userId: string) {
    await this.prisma.user.update({
      where: { id: userId },
      data: { refreshTokenHash: null },
    });
    return { success: true, message: 'تم تسجيل الخروج بنجاح' };
  }

  private async issueTokens(userId: string, phone: string, role: string) {
    const payload = { sub: userId, phone, role, country: 'JO' };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: process.env.JWT_ACCESS_SECRET ?? 'sooqjordan_dev_access_secret_key',
        expiresIn: '15m',
      }),
      this.jwtService.signAsync(payload, {
        secret: process.env.JWT_REFRESH_SECRET ?? 'sooqjordan_dev_refresh_secret_key',
        expiresIn: '7d',
      }),
    ]);

    return { accessToken, refreshToken };
  }

  private async updateRefreshTokenHash(userId: string, refreshToken: string) {
    const refreshTokenHash = await argon2.hash(refreshToken, {
      type: argon2.argon2id,
    });
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        refreshTokenHash,
        lastLoginAt: new Date(),
      },
    });
  }
}
