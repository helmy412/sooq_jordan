import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { PrismaService } from '../common/prisma/prisma.service';

@ApiTags('Favorites (Saved Ads)')
@Controller('favorites')
export class FavoritesController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('user/:userId')
  @ApiOperation({ summary: 'List all saved favorite ads for a user' })
  async getUserFavorites(@Param('userId', new ParseUUIDPipe()) userId: string) {
    return this.prisma.favorite.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: {
        ad: {
          include: {
            governorate: true,
            location: true,
            images: { orderBy: { sortOrder: 'asc' } },
            vehicleListing: {
              include: { brand: true, model: true },
            },
          },
        },
      },
    });
  }

  @Post()
  @ApiOperation({ summary: 'Save an advertisement to user favorites' })
  async addFavorite(@Body() body: { userId: string; adId: string }) {
    return this.prisma.favorite.upsert({
      where: {
        userId_adId: {
          userId: body.userId,
          adId: body.adId,
        },
      },
      update: {},
      create: {
        userId: body.userId,
        adId: body.adId,
      },
    });
  }

  @Delete(':userId/:adId')
  @ApiOperation({ summary: 'Remove an advertisement from user favorites' })
  async removeFavorite(
    @Param('userId', new ParseUUIDPipe()) userId: string,
    @Param('adId', new ParseUUIDPipe()) adId: string,
  ) {
    return this.prisma.favorite.delete({
      where: {
        userId_adId: { userId, adId },
      },
    });
  }
}

import { Module } from '@nestjs/common';

@Module({
  controllers: [FavoritesController],
})
export class FavoritesModule {}
