import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';
import { Database } from './database/database';

import 'reflect-metadata';

import { Logger, ValidationPipe, VersioningType } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { AppConfig } from './config';
import { GlobalExceptionFilter } from './filters/exception.filter';

async function bootstrap() {
  if (!AppConfig.isValid) throw new Error('Invalid configuration');

  let dbInitialized = false;

  while (!dbInitialized) {
    Logger.log('Initializing db...');

    await Database.initialize()
      .then(() => (dbInitialized = true))
      .catch(() => (dbInitialized = false));

    await new Promise((r) => setTimeout(r, 500));
  }

  const app = await NestFactory.create(AppModule);

  const swaggerConfig = new DocumentBuilder()
    .setTitle('C0nv3rt API')
    .setDescription('C0nv3rt API spec')
    .setVersion('1.0')
    //.addBearerAuth()
    //.addSecurityRequirements('bearer')
    .build();

  try {
    const metadataPath = './metadata';
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const metadata = await import(metadataPath);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-member-access
    await SwaggerModule.loadPluginMetadata(metadata.default);
  } catch {}

  if (AppConfig.environment.isDev)
    SwaggerModule.setup('/api/swagger', app, () =>
      SwaggerModule.createDocument(app, swaggerConfig),
    );

  app.enableCors('*');
  app.setGlobalPrefix('/api');
  app.enableVersioning({
    type: VersioningType.URI,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new GlobalExceptionFilter());

  await app.listen(3000);
}

bootstrap();
