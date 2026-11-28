import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { PrismaService } from '../common/prisma/prisma.service';

@ApiTags('Reports (Flagged Ads & Moderation)')
@Controller('reports')
export class ReportsController {
  constructor(private readonly prisma: PrismaService) {}

  @Post()
  @ApiOperation({ summary: 'Report a violating or fraudulent advertisement' })
  async createReport(
    @Body()
    body: {
      adId: string;
      reporterId: string;
      reason: string;
      details?: string;
    },
  ) {
    return this.prisma.report.create({
      data: {
        adId: body.adId,
        reporterId: body.reporterId,
        reason: body.reason,
        details: body.details,
      },
    });
  }

  @Get()
  @ApiOperation({ summary: 'List reported advertisements for moderation' })
  async listReports() {
    return this.prisma.report.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        ad: {
          select: { id: true, title: true, referenceNumber: true, priceJod: true },
        },
        reporter: {
          select: { id: true, fullName: true, phone: true },
        },
      },
    });
  }
}

import { Module } from '@nestjs/common';

@Module({
  controllers: [ReportsController],
})
export class ReportsModule {}
