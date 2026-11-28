import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { JORDAN_CONFIG } from '@sooqjordan/shared';
import { PrismaService } from '../common/prisma/prisma.service';
import { Public } from '../common/decorators/public.decorator';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  @Public()
  @ApiOperation({ summary: 'System health check & Jordan localization verification' })
  async checkHealth() {
    let databaseConnected = false;
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      databaseConnected = true;
    } catch {
      databaseConnected = false;
    }

    return {
      status: 'ok',
      platform: 'SooqJordan (سوق الأردن)',
      country: JORDAN_CONFIG.COUNTRY_CODE,
      currency: JORDAN_CONFIG.CURRENCY_CODE,
      locale: JORDAN_CONFIG.LOCALE,
      timezone: JORDAN_CONFIG.TIMEZONE,
      databaseConnected,
      timestamp: new Date().toISOString(),
    };
  }
}
