import { Body, Controller, Delete, Get, HttpCode, Param, ParseUUIDPipe, Post, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { AdsService } from './ads.service';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { CreateVehicleAdDto } from './dto/create-vehicle-ad.dto';

@ApiTags('Ads (Classifieds Listings in JOD)')
@Controller('ads')
export class AdsController {
  constructor(private readonly adsService: AdsService) {}

  @Get('latest')
  @Public()
  @ApiOperation({ summary: 'Fetch latest active Jordanian classified ads priced in JOD' })
  async getLatestAds(@Query('limit') limit?: number) {
    return this.adsService.findLatestAds(limit ? Number(limit) : 12);
  }

  @Post('vehicle')
  @ApiOperation({ summary: 'Create a new vehicle ad in JOD with S3-uploaded images (requires JWT)' })
  async createVehicleAd(
    @CurrentUser() user: { sub: string },
    @Body() dto: CreateVehicleAdDto,
  ) {
    return this.adsService.createVehicleAd(user.sub, dto);
  }

  @Get('search')
  @Public()
  @ApiOperation({
    summary:
      'PostgreSQL full-text + trigram search with Arabic normalization, filtering, sorting and pagination',
  })
  async searchAds(@Query() query: Record<string, string>) {
    return this.adsService.searchAds({
      query: query.query,
      categorySlug: query.categorySlug,
      governorateId: query.governorateId,
      locationId: query.locationId,
      priceFrom: query.priceFrom ? Number(query.priceFrom) : undefined,
      priceTo: query.priceTo ? Number(query.priceTo) : undefined,
      isFeatured: query.isFeatured === 'true' ? true : undefined,
      sortBy: (query.sortBy as 'NEWEST' | 'PRICE_ASC' | 'PRICE_DESC') ?? 'NEWEST',
      page: query.page ? Number(query.page) : 1,
      limit: query.limit ? Number(query.limit) : 20,
    });
  }

  // IMPORTANT: keep this dynamic route after all literal routes (/latest, /search, /vehicle).
  @Get(':id')
  @Public()
  @ApiOperation({ summary: 'Get full advertisement details, images, seller and specifications' })
  async getAdById(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.adsService.findAdById(id);
  }

  @Delete(':id')
  @HttpCode(204)
  async deleteAd(@Param('id', new ParseUUIDPipe()) id: string, @CurrentUser() user: { sub: string }) {
    await this.adsService.deleteOwnedAd(id, user.sub);
  }
}
