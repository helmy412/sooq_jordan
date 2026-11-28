import { NestFactory } from '@nestjs/core';
import * as express from 'express';
import * as path from 'path';
import { ValidationPipe, Logger } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { RequestLoggingInterceptor } from './common/interceptors/request-logging.interceptor';

async function bootstrap() {
  const logger = new Logger('SooqJordanAPI');
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api/v1');

  // Development fallback for uploaded images when S3 credentials are not configured.
  app.use('/uploads/files', express.static(path.join(process.cwd(), 'uploads')));

  const corsOrigins = (process.env.CORS_ORIGINS ?? 'http://localhost:3000').split(',');
  app.enableCors({
    origin: corsOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  app.useGlobalFilters(new GlobalExceptionFilter());
  app.useGlobalInterceptors(new RequestLoggingInterceptor());

  const swaggerConfig = new DocumentBuilder()
    .setTitle('SooqJordan API (سوق الأردن)')
    .setDescription(
      'REST API for SooqJordan - Jordanian Classifieds & Marketplace Platform (Country: JO | Currency: JOD)',
    )
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, document);

  const port = Number(process.env.API_PORT ?? 4000);
  await app.listen(port);
  logger.log(`🇯🇴 SooqJordan API running on http://localhost:${port}/api/v1`);
  logger.log(`📘 Swagger Docs available on http://localhost:${port}/api/docs`);
}

bootstrap();
