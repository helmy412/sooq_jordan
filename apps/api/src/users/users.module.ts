import { Controller, Get, NotFoundException, Param, ParseUUIDPipe } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { PrismaService } from '../common/prisma/prisma.service';

@ApiTags('Users (Profile & User Ads)')
@Controller('users')
export class UsersController {
  constructor(private readonly prisma: PrismaService) {}

  @Get(':id/profile')
  @ApiOperation({ summary: 'Get Jordanian user public profile, governorate, and active ads' })
  async getUserProfile(@Param('id', new ParseUUIDPipe()) id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        fullName: true,
        phone: true,
        avatarUrl: true,
        bio: true,
        isVerified: true,
        whatsappEnabled: true,
        createdAt: true,
        governorate: true,
        location: true,
        ads: {
          where: { status: 'ACTIVE' },
          orderBy: { publishedAt: 'desc' },
          include: {
            governorate: true,
            location: true,
            images: { orderBy: { sortOrder: 'asc' } },
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('المستخدم غير موجود');
    }

    return user;
  }
}

import { Module } from '@nestjs/common';

@Module({
  controllers: [UsersController],
})
export class UsersModule {}
