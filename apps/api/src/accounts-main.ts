import { Module, ValidationPipe } from '@nestjs/common';
import { APP_GUARD, NestFactory } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import type { RequestHandler } from 'express';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { AuthModule } from './auth/auth.module';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { PrismaModule } from './common/prisma/prisma.module';
import { HealthController } from './health/health.controller';
import { AdsModule } from './ads/ads.module';
import { ChatModule } from './chat/chat.module';
import { LocationsModule } from './locations/locations.module';
import { VehiclesModule } from './vehicles/vehicles.module';
import { UploadsModule } from './uploads/uploads.module';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    AdsModule,
    ChatModule,
    LocationsModule,
    VehiclesModule,
    UploadsModule,
    JwtModule.register({}),
    ThrottlerModule.forRoot([
      { ttl: Number(process.env.RATE_LIMIT_TTL ?? 60_000), limit: Number(process.env.RATE_LIMIT_MAX ?? 120) },
    ]),
  ],
  controllers: [HealthController],
  providers: [
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_GUARD, useClass: JwtAuthGuard },
  ],
})
class AccountsModule {}

async function bootstrap() {
  const app = await NestFactory.create(AccountsModule);
  app.setGlobalPrefix('api/v1');
  const markAdValidation: RequestHandler = (_request, response, next) => {
    response.setHeader('X-SooqJordan-Ad-Validation', 'nonempty-title-description');
    next();
  };
  app.use('/api/v1/ads/vehicle', markAdValidation);
  app.enableCors({
    origin: (process.env.CORS_ORIGINS ?? 'http://localhost:3000').split(','),
    methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
    credentials: true,
  });
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    transformOptions: { enableImplicitConversion: true },
  }));
  app.useGlobalFilters(new GlobalExceptionFilter());
  await app.listen(Number(process.env.API_PORT ?? 4000), '0.0.0.0');
}

void bootstrap();
