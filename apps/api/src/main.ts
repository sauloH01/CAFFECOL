import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import * as express from 'express';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const allowedOrigins = process.env.NODE_ENV === 'production'
    ? ['https://www.kafe.com'] // Reemplaza con tu dominio de producción
    : ['http://localhost:3001', 'http://127.0.0.1:3001', 'http://localhost:3000'];
app.enableCors({
  origin: 'http://localhost:3001', // Tu frontend
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization'], // 👈 Indispensable para el 401
});
  
  app.use('/api/v1/payments/webhooks/stripe', express.raw({ type: 'application/json' }));

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.setGlobalPrefix('api/v1');

  const config = new DocumentBuilder()
    .setTitle('KAFE API')
    .setDescription('Cafe etico con IA y Blockchain')
    .setVersion('1.0')
    .addBearerAuth({ type: 'http', scheme: 'bearer' }, 'JWT-auth')
    .build();

  SwaggerModule.setup('docs', app, SwaggerModule.createDocument(app, config));

  const port = process.env.PORT || 3000;
  await app.listen(port);

  console.log(`\n  ☕ KAFE API: http://localhost:${port}/api/v1`);
  console.log(`  📖 Swagger:  http://localhost:${port}/docs\n`);
}
bootstrap();