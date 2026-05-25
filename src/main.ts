import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import type { Request, Response } from 'express';
import { collectDefaultMetrics, Registry } from 'prom-client';
import { AppModule } from './app.module';
import { PrismaService } from './infrastructure/database/prisma/prisma.service';
import { ApplicationErrorFilter } from './infrastructure/external-service/audit/application-error.filter';
import { BusinessErrorFilter } from './infrastructure/external-service/audit/business-error.filter';
import { AuditInterceptor } from './infrastructure/external-service/audit/audit.interceptor';
import { AuditClient } from './infrastructure/external-service/audit/audit.client';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  const metricsRegistry = new Registry();
  collectDefaultMetrics({ register: metricsRegistry, prefix: 'search_service_' });
  const httpServer = app.getHttpAdapter().getInstance();
  httpServer.get('/api/metrics', async (_req: Request, res: Response) => {
    res.setHeader('Content-Type', metricsRegistry.contentType);
    res.send(await metricsRegistry.metrics());
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );
  app.useGlobalFilters(new BusinessErrorFilter(), new ApplicationErrorFilter());
  app.useGlobalInterceptors(new AuditInterceptor(new AuditClient()));

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Search Service API')
    .setDescription('Recherche produits, suggestions, historique et cache index')
    .setVersion('1.0')
    .build();
  const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, swaggerDocument);

  const prisma = app.get(PrismaService);
  await prisma.enableShutdownHooks(app);

  const port = Number(process.env.PORT) || 3000;

  await app.listen(port);

  console.log(`API running on http://localhost:${port}/api`);
  console.log(`Swagger UI: http://localhost:${port}/api/docs`);
}

bootstrap();
